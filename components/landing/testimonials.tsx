import { SectionIntro } from "@/components/landing/shared";

export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-6 py-24">
      <SectionIntro title="Trusted by Players" subtitle="" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
          <p className="text-sm text-white/70">
            "Finally a subscription where competition and giving actually fit
            together."
          </p>
          <p className="mt-4 text-sm font-medium text-white">Ayesha, London</p>
        </article>
        <article className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
          <p className="text-sm text-white/70">
            "The 5-score rule keeps it fair. The dashboard is clean and fast."
          </p>
          <p className="mt-4 text-sm font-medium text-white">
            Daniel, Cape Town
          </p>
        </article>
        <article className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
          <p className="text-sm text-white/70">
            "Our charity saw consistent monthly contributions from golfers."
          </p>
          <p className="mt-4 text-sm font-medium text-white">
            Nina, Charity Partner
          </p>
        </article>
      </div>
    </section>
  );
}
