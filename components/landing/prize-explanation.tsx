import { CardItem, SectionIntro } from "@/components/landing/shared";

export function PrizeExplanation() {
  return (
    <section id="prize-explanation" className="mx-auto max-w-6xl px-6 py-24">
      <SectionIntro
        title="Prize Logic"
        subtitle="Monthly draw uses five random numbers from 1 to 45."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <CardItem
          title="5 Matches"
          text="Jackpot tier 40%, with rollover if no winners."
        />
        <CardItem
          title="4 Matches"
          text="Second tier 35%, split equally among eligible winners."
        />
        <CardItem
          title="3 Matches"
          text="Third tier 25%, split equally among tier winners."
        />
      </div>
    </section>
  );
}
