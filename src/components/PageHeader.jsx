export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-ink-soft" />
      <div className="pointer-events-none absolute -bottom-32 right-32 size-56 rounded-full bg-[#12332f]" />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="eyebrow text-brand-400">{eyebrow}</p>}
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        {children && <p className="mt-3 max-w-2xl text-slate-300">{children}</p>}
      </div>
    </section>
  );
}
