import {
  BellIcon,
  CalendarIcon,
  FileTextIcon,
  GlobeIcon,
  InputIcon,
} from "@radix-ui/react-icons";

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";

const features = [
  {
    Icon: FileTextIcon,
    name: "Save your scores",
    description:
      "We keep your last 5 Stableford scores in sync for each draw month.",
    href: "/dashboard",
    cta: "Open dashboard",
    background: (
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl opacity-60" />
    ),
    className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
  },
  {
    Icon: InputIcon,
    name: "Fast search",
    description:
      "Find your draw history, winnings, and score trends in one place.",
    href: "/dashboard",
    cta: "View history",
    background: (
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl opacity-60" />
    ),
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
  },
  {
    Icon: GlobeIcon,
    name: "Charity coverage",
    description:
      "Support verified charity partners and set your contribution share.",
    href: "/charities",
    cta: "Browse charities",
    background: (
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-blue-400/20 blur-3xl opacity-60" />
    ),
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
  },
  {
    Icon: CalendarIcon,
    name: "Monthly cadence",
    description:
      "Lottery runs monthly with transparent tiers and rollover logic.",
    href: "/pricing",
    cta: "See rules",
    background: (
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-violet-400/20 blur-3xl opacity-60" />
    ),
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: BellIcon,
    name: "Smart alerts",
    description:
      "Get notified for subscription updates, draw results, and winner actions.",
    href: "/dashboard",
    cta: "Manage alerts",
    background: (
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-amber-400/20 blur-3xl opacity-60" />
    ),
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-2 lg:row-end-4",
  },
];

export function BentoHighlights() {
  return (
    <section
      id="bento-highlights"
      className="mx-auto w-full max-w-6xl px-6 py-24"
    >
      <div className="rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-md md:p-8">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Platform Highlights
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          A modern experience designed for speed, trust, and impact.
        </p>
        <div className="mt-10">
          <BentoGrid className="lg:grid-rows-3">
            {features.map((feature) => (
              <BentoCard key={feature.name} {...feature} />
            ))}
          </BentoGrid>
        </div>
      </div>
    </section>
  );
}
