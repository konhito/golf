import Link from "next/link";

const stack = [
  "Frontend: Next.js (App Router) + TypeScript",
  "UI: Tailwind CSS + Magic UI style components",
  "Backend: Supabase (PostgreSQL, Auth, Storage)",
  "Payments: Stripe (monthly & yearly subscriptions)",
  "Deployment: Vercel",
  "Auth: Supabase Auth (JWT-based)",
];

const coreFeatures = [
  {
    title: "1. Authentication",
    points: [
      "Signup/Login with email + password",
      "Protected routes for authenticated users",
      "Session persistence",
    ],
  },
  {
    title: "2. Subscription System",
    points: [
      "Monthly and yearly plans (yearly discounted)",
      "Stripe integration and webhook updates",
      "Store user_id, plan_type, status, renewal_date",
    ],
  },
  {
    title: "3. User Dashboard",
    points: [
      "Subscription status, score management, charity details",
      "Draw participation summary and winnings overview",
      "Fast and mobile-first layout",
    ],
  },
  {
    title: "4. Score Management",
    points: [
      "Exactly last 5 scores",
      "Score range 1-45 with date per score",
      "Newest score replaces oldest automatically",
    ],
  },
  {
    title: "5. Draw System",
    points: [
      "Admin-triggered monthly draw with 5 random numbers (1-45)",
      "Tier split: 5 matches 40%, 4 matches 35%, 3 matches 25%",
      "Jackpot rollover support and winner persistence",
    ],
  },
  {
    title: "6. Charity System",
    points: [
      "Charity selection at signup",
      "Minimum 10% contribution with custom percentage",
      "Charity directory and user_charity mapping",
    ],
  },
  {
    title: "7. Winner Verification",
    points: [
      "Proof upload for winners",
      "Admin approve/reject flow",
      "Status flow: pending -> approved -> paid",
    ],
  },
  {
    title: "8. Admin Panel",
    points: [
      "Manage users, subscriptions, charities, winners",
      "Run draw and approve proofs",
      "Analytics: users, pool, charity contributions",
    ],
  },
  {
    title: "9. UI / UX",
    points: [
      "Animated hero, interactive cards/buttons, stats sections",
      "Modern SaaS aesthetic focused on impact storytelling",
      "Homepage with hero, how-it-works, impact, prize, trust",
    ],
  },
  {
    title: "10-13. Ops & Delivery",
    points: [
      "Performance, skeletons, toasts, error handling",
      "Email notifications for subscription/draw/winner updates",
      "Supabase schema with relations and RLS",
      "Vercel-ready env vars and clean project structure",
    ],
  },
];

export function PlatformBlueprint() {
  return (
    <section
      id="platform-blueprint"
      className="mx-auto w-full max-w-6xl px-6 py-24"
    >
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md md:p-10">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Golf Charity Subscription Platform
        </h2>
        <p className="mt-4 max-w-3xl text-white/70">
          A subscription-based experience where golfers submit Stableford
          scores, join monthly draws, and contribute to selected charities.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {stack.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/signup"
            className="rounded-md bg-emerald-400 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-300"
          >
            Start Subscription
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-white/20 px-4 py-2 text-sm text-white hover:border-white/40"
          >
            Login
          </Link>
          <Link
            href="/pricing"
            className="rounded-md border border-white/20 px-4 py-2 text-sm text-white hover:border-white/40"
          >
            View Pricing
          </Link>
          <Link
            href="/dashboard"
            className="rounded-md border border-white/20 px-4 py-2 text-sm text-white hover:border-white/40"
          >
            User Dashboard
          </Link>
          <Link
            href="/charities"
            className="rounded-md border border-white/20 px-4 py-2 text-sm text-white hover:border-white/40"
          >
            Charity Directory
          </Link>
          <Link
            href="/admin"
            className="rounded-md border border-white/20 px-4 py-2 text-sm text-white hover:border-white/40"
          >
            Admin Panel
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {coreFeatures.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-sm"
          >
            <h3 className="text-lg font-semibold text-white">
              {feature.title}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {feature.points.map((point) => (
                <li key={point}>- {point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
