export default function SectionTitle({ title, sub, center = false, light = false }: { title: string; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2 className={`font-display text-3xl font-bold leading-tight md:text-4xl ${light ? "text-white" : "text-brand-deep"}`}>{title}</h2>
      <span aria-hidden className={`mt-4 block h-1 w-14 bg-accent ${center ? "mx-auto" : ""}`} />
      {sub && <p className={`mt-4 max-w-2xl text-lg ${center ? "mx-auto" : ""} ${light ? "text-white/80" : "text-ink/70"}`}>{sub}</p>}
    </div>
  );
}
