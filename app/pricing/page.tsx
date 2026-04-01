"use client";

import { useState } from "react";

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  const checkout = async (plan: "monthly" | "yearly") => {
    setLoading(plan);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
    setLoading(null);
  };

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-20">
      <h1 className="text-3xl font-semibold">Pricing</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border p-6">
          <p className="text-2xl font-semibold">Monthly</p>
          <p className="mt-2 text-muted-foreground">$29 / month</p>
          <button
            onClick={() => checkout("monthly")}
            className="mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            {loading === "monthly" ? "Loading..." : "Subscribe Monthly"}
          </button>
        </article>
        <article className="rounded-xl border p-6">
          <p className="text-2xl font-semibold">Yearly</p>
          <p className="mt-2 text-muted-foreground">$299 / year</p>
          <button
            onClick={() => checkout("yearly")}
            className="mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            {loading === "yearly" ? "Loading..." : "Subscribe Yearly"}
          </button>
        </article>
      </div>
    </main>
  );
}
