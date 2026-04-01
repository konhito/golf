export function SectionIntro({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-white/70">{subtitle}</p>
    </div>
  );
}

export function CardItem({ title, text }: { title: string; text: string }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <h3 className="relative text-lg font-semibold text-white">{title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-white/70">
        {text}
      </p>
    </article>
  );
}
