export function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="relative h-[80svh] overflow-hidden border-b border-white/10">
      {children}
      <p className="absolute left-4 top-4 z-10 text-[11px] tracking-[3px] text-brand-green">{title}</p>
    </section>
  )
}
