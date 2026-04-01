"use client";

import { addScoreAction } from "@/app/actions";
import { SubmitButton } from "@/components/auth/submit-button";

export function AddScoreForm() {
  return (
    <section className="mt-10 rounded-xl border p-6">
      <h2 className="text-xl font-semibold">Add Score (1-45)</h2>
      <form
        action={addScoreAction}
        className="mt-4 grid gap-3 md:grid-cols-3"
      >
        <input
          name="score"
          type="number"
          min={1}
          max={45}
          required
          className="rounded-md border bg-transparent px-3 py-2"
        />
        <input
          name="date"
          type="date"
          required
          className="rounded-md border bg-transparent px-3 py-2"
        />
        <SubmitButton loadingText="Saving...">Save Score</SubmitButton>
      </form>
    </section>
  );
}
