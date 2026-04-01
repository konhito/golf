import { createClient } from "@/lib/supabase/server";
import { AddScoreForm } from "@/components/dashboard/add-score-form";
import { LogoutButton } from "@/components/dashboard/logout-button";

export default async function DashboardPage() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20">
        Configure Supabase env vars to enable dashboard.
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const [{ data: scores }, { data: subscription }, { data: charityLink }] =
    await Promise.all([
      supabase
        .from("scores")
        .select("*")
        .eq("user_id", user.id)
        .order("date", { ascending: false })
        .limit(5),
      supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single(),
      supabase
        .from("user_charity")
        .select("percentage,charities(name)")
        .eq("user_id", user.id)
        .single(),
    ]);

  const charityName =
    charityLink && typeof charityLink === "object" && "charities" in charityLink
      ? ((charityLink as { charities?: { name?: string } | null }).charities
          ?.name ?? "not set")
      : "not set";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-20">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <LogoutButton />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Subscription</p>
          <p className="mt-2 font-medium">
            {subscription?.plan_type || "none"} -{" "}
            {subscription?.status || "inactive"}
          </p>
        </article>
        <article className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Selected Charity</p>
          <p className="mt-2 font-medium">{charityName}</p>
          <p className="text-sm text-muted-foreground">
            Contribution: {charityLink?.percentage || 0}%
          </p>
        </article>
        <article className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Draw Participation</p>
          <p className="mt-2 font-medium">Active with latest 5 scores</p>
        </article>
      </div>

      <AddScoreForm />

      <section className="mt-10 rounded-xl border p-6">
        <h2 className="text-xl font-semibold">Latest 5 Scores</h2>
        <ul className="mt-4 space-y-2">
          {(scores || []).map((score) => (
            <li
              key={score.id}
              className="flex items-center justify-between rounded-md border px-3 py-2"
            >
              <span>{score.score}</span>
              <span className="text-sm text-muted-foreground">
                {new Date(score.date).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
