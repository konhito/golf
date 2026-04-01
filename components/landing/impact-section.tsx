import { CardItem, SectionIntro } from "@/components/landing/shared";

export function ImpactSection() {
  return (
    <section id="charity-impact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionIntro
        title="Charity Impact"
        subtitle="Choose a charity and set your contribution at signup (minimum 10%)."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <CardItem
          title="Player Directed"
          text="Each subscriber picks where their contribution goes."
        />
        <CardItem
          title="Visible Allocation"
          text="Contribution percentages are recorded and auditable."
        />
        <CardItem
          title="Growing Pool"
          text="A portion supports impact while the draw drives excitement."
        />
      </div>
    </section>
  );
}
