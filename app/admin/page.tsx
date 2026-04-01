import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Heart, TrendingUp, DollarSign, LogOut } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";

async function runDraw() {
  "use server";
  const supabaseAdmin = getSupabaseAdmin();
  await supabaseAdmin.rpc("run_monthly_draw");
}

export default async function AdminPage() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20">
        Configure Supabase env vars to enable admin.
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.email !== process.env.ADMIN_EMAIL) {
    return <main className="mx-auto max-w-3xl px-6 py-20">Access denied.</main>;
  }

  // Fetch comprehensive data
  const [
    { count: totalUsers },
    { count: activeSubscriptions },
    { data: allCharities },
    { data: winners },
    { data: recentScores },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("subscriptions")
      .select("*", { count: "exact" })
      .eq("status", "active"),
    supabase.from("charities").select("*").order("name"),
    supabase
      .from("winners")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("scores")
      .select("*, user_id")
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  // Fetch user-charity data for contribution stats
  const { data: userCharities } = await supabase
    .from("user_charity")
    .select("charity_id, percentage, user_id");

  // Build charity stats
  const charityStats = (allCharities || []).map((charity) => {
    const userContributions = (userCharities || []).filter(
      (uc) => uc.charity_id === charity.id
    );
    const avgContribution =
      userContributions.length > 0
        ? Math.round(
            userContributions.reduce((sum, uc) => sum + (uc.percentage || 0), 0) /
              userContributions.length
          )
        : 0;

    const charityScores = (recentScores || [])
      .map((score) => {
        const userCharity = (userCharities || []).find(
          (uc) => uc.user_id === score.user_id && uc.charity_id === charity.id
        );
        return userCharity ? 1 : 0;
      })
      .reduce((a: number, b: number) => a + b, 0);

    return {
      ...charity,
      userCount: userContributions.length,
      avgContribution,
      scoreCount: charityScores,
    };
  });

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-20">
      {/* Admin Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Manage platform, charities, and monitor activity
          </p>
        </div>
        <Suspense fallback={<div className="h-10 w-24 bg-muted rounded" />}>
          <form className="inline">
            <AdminLogoutButton />
          </form>
        </Suspense>
      </div>

      {/* High-level Stats */}
      <div className="grid gap-4 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalUsers || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Active Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{activeSubscriptions || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Total Charities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{allCharities?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Prize Pools
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{(winners || []).length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Draw */}
      <Card className="mb-8 border-emerald-200 bg-gradient-to-r from-emerald-50 to-transparent dark:border-emerald-900/50 dark:from-emerald-950/30">
        <CardHeader>
          <CardTitle>Monthly Draw Management</CardTitle>
          <CardDescription>
            Run the monthly prize draw for all eligible participants
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={runDraw} className="inline">
            <Button
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
              size="lg"
            >
              Run Monthly Draw
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Charities Overview */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">All Charities</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {charityStats.map((charity) => (
            <Card key={charity.id} className="flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{charity.name}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {charity.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Users Contributing</p>
                    <p className="text-2xl font-semibold">{charity.userCount}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Avg Contribution</p>
                    <p className="text-2xl font-semibold">{charity.avgContribution}%</p>
                  </div>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Related Scores</p>
                  <p className="text-lg font-semibold">{charity.scoreCount}</p>
                </div>
                <Badge className="w-fit bg-blue-600">
                  ID: {charity.id.slice(0, 8)}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Winners */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Winners</CardTitle>
          <CardDescription>Last 10 prize draw winners</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(winners || []).map((winner) => (
              <div
                key={winner.id}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition"
              >
                <div className="flex-1">
                  <p className="font-medium">User {winner.user_id.slice(0, 8)}</p>
                  <p className="text-sm text-muted-foreground">
                    Matches: {winner.match_count} • Status: {winner.status}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">${winner.prize_amount}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(winner.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Scores Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Scores Activity</CardTitle>
          <CardDescription>Last 20 score submissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {(recentScores || []).map((score) => (
              <div
                key={score.id}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition text-sm"
              >
                <div>
                  <p className="font-medium">Score: {score.score}</p>
                  <p className="text-muted-foreground">
                    User {score.user_id.slice(0, 8)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground">
                    {new Date(score.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
