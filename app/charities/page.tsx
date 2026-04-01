import { createClient } from "@/lib/supabase/server";

export default async function CharitiesPage() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20">
        Configure Supabase env vars to view charities.
      </main>
    );
  }

  const supabase = await createClient();
  const { data: charities } = await supabase
    .from("charities")
    .select("*")
    .order("name");

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-20">
      <h1 className="text-3xl font-semibold">Charity Directory</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {(charities || []).map((charity) => (
          <article key={charity.id} className="rounded-xl border p-4">
            <p className="font-medium">{charity.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {charity.description}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
