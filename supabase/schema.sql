-- Extensions
create extension if not exists pgcrypto;

-- Profiles
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  is_admin boolean default false,
  created_at timestamptz default now()
);

-- Charities
create table if not exists charities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  image text,
  created_at timestamptz default now()
);

-- User charity preference
create table if not exists user_charity (
  user_id uuid primary key references auth.users(id) on delete cascade,
  charity_id uuid not null references charities(id) on delete restrict,
  percentage int not null check (percentage >= 10 and percentage <= 100),
  created_at timestamptz default now()
);

-- Subscriptions
create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plan_type text not null check (plan_type in ('monthly','yearly')),
  status text not null check (status in ('active','inactive','canceled','past_due')),
  renewal_date timestamptz,
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Scores (last 5 enforced by trigger)
create table if not exists scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  score int not null check (score >= 1 and score <= 45),
  date date not null,
  created_at timestamptz default now()
);

create or replace function trim_scores_to_five() returns trigger as $$
begin
  delete from scores
  where id in (
    select id from scores
    where user_id = new.user_id
    order by date desc, created_at desc
    offset 5
  );
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_trim_scores on scores;
create trigger trg_trim_scores
after insert on scores
for each row execute function trim_scores_to_five();

-- Draws and winners
create table if not exists draws (
  id uuid primary key default gen_random_uuid(),
  numbers int[] not null,
  month text not null,
  status text not null check (status in ('pending','completed')),
  jackpot_rollover numeric(12,2) default 0,
  created_at timestamptz default now()
);

create table if not exists winners (
  id uuid primary key default gen_random_uuid(),
  draw_id uuid not null references draws(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  match_count int not null check (match_count in (3,4,5)),
  prize_amount numeric(12,2) not null default 0,
  status text not null default 'pending' check (status in ('pending','approved','paid','rejected')),
  proof_image_url text,
  created_at timestamptz default now()
);

-- Simple prize pool ledger
create table if not exists pool_ledger (
  id uuid primary key default gen_random_uuid(),
  month text not null,
  total_pool numeric(12,2) not null default 0,
  created_at timestamptz default now()
);

-- Draw execution function
create or replace function run_monthly_draw() returns void as $$
declare
  draw_numbers int[];
  draw_month text;
  draw_id uuid;
  tier5_count int;
  tier4_count int;
  tier3_count int;
  pool_amount numeric(12,2);
begin
  draw_month := to_char(now(), 'YYYY-MM');
  draw_numbers := array(
    select n from (
      select floor(random() * 45 + 1)::int as n
      from generate_series(1,200)
    ) s
    group by n
    order by random()
    limit 5
  );

  insert into draws(numbers, month, status)
  values(draw_numbers, draw_month, 'pending')
  returning id into draw_id;

  select coalesce(sum(total_pool), 0) into pool_amount from pool_ledger where month = draw_month;

  with latest_scores as (
    select user_id, array_agg(score order by date desc, created_at desc) as score_arr
    from (
      select *, row_number() over (partition by user_id order by date desc, created_at desc) as rn
      from scores
    ) s
    where rn <= 5
    group by user_id
  ),
  matches as (
    select
      user_id,
      (select count(*) from unnest(score_arr) ss where ss = any(draw_numbers)) as match_count
    from latest_scores
  )
  insert into winners(draw_id, user_id, match_count, prize_amount, status)
  select draw_id, user_id, match_count, 0, 'pending'
  from matches
  where match_count in (3,4,5);

  select count(*) into tier5_count from winners where draw_id = run_monthly_draw.draw_id and match_count = 5;
  select count(*) into tier4_count from winners where draw_id = run_monthly_draw.draw_id and match_count = 4;
  select count(*) into tier3_count from winners where draw_id = run_monthly_draw.draw_id and match_count = 3;

  if tier5_count > 0 then
    update winners set prize_amount = round((pool_amount * 0.40) / tier5_count, 2)
    where draw_id = run_monthly_draw.draw_id and match_count = 5;
  else
    update draws set jackpot_rollover = round(pool_amount * 0.40, 2) where id = draw_id;
  end if;

  if tier4_count > 0 then
    update winners set prize_amount = round((pool_amount * 0.35) / tier4_count, 2)
    where draw_id = run_monthly_draw.draw_id and match_count = 4;
  end if;

  if tier3_count > 0 then
    update winners set prize_amount = round((pool_amount * 0.25) / tier3_count, 2)
    where draw_id = run_monthly_draw.draw_id and match_count = 3;
  end if;

  update draws set status = 'completed' where id = draw_id;
end;
$$ language plpgsql;

-- RLS
alter table profiles enable row level security;
alter table charities enable row level security;
alter table user_charity enable row level security;
alter table subscriptions enable row level security;
alter table scores enable row level security;
alter table draws enable row level security;
alter table winners enable row level security;

create policy "read charities" on charities for select using (true);
create policy "manage own charity link" on user_charity for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "manage own scores" on scores for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "read own sub" on subscriptions for select using (auth.uid() = user_id);
create policy "read own winners" on winners for select using (auth.uid() = user_id);
create policy "read draws" on draws for select using (true);
create policy "read own profile" on profiles for select using (auth.uid() = id);
