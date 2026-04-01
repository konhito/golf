import { CardItem, SectionIntro } from "@/components/landing/shared";

const steps = [
  {
    title: "1. Subscribe",
    text: "Pick monthly or yearly plan and connect Stripe billing securely.",
  },
  {
    title: "2. Track Scores",
    text: "Maintain exactly your last 5 Stableford scores between 1 and 45.",
  },
  {
    title: "3. Monthly Draw",
    text: "Get matched against draw numbers and win while supporting charity.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-24">
      <SectionIntro
        title="How It Works"
        subtitle="A transparent flow built for players and causes."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <CardItem key={step.title} title={step.title} text={step.text} />
        ))}
      </div>
    </section>
  );
}
