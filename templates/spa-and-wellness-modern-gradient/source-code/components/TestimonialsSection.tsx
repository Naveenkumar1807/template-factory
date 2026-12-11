import { siteConfig } from "@/site.config";

export function TestimonialsSection() {
  const { testimonials } = siteConfig;
  const [leadItem, ...secondaryItems] = testimonials.items;

  if (!leadItem) return null;

  return (
    <section className="border-b hairline bg-[var(--color-surface)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              05 / {testimonials.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
              {testimonials.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--color-muted)]">
            {testimonials.subtitle}
          </p>
        </div>

        {/* Lead Magazine Pull-Quote */}
        <figure className="aurora-canvas mt-10 rounded-[2rem] border hairline bg-[var(--color-bg)] p-7 sm:rounded-[2.25rem] sm:p-12">
          <blockquote className="max-w-4xl font-serif text-3xl italic leading-[1.2] text-[var(--color-text)] sm:text-4xl lg:text-5xl">
            &ldquo;{leadItem.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="font-medium text-[var(--color-primary)]">
              {leadItem.guestName}
            </span>
            <span className="text-[var(--color-muted)]">
              {leadItem.treatment} · {leadItem.location}
            </span>
          </figcaption>
        </figure>

        {/* Secondary Glass Guest Notes */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondaryItems.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-[2rem] border hairline bg-[var(--color-surface-cream)] p-6 sm:p-9"
            >
              <blockquote className="font-serif text-2xl leading-snug text-[var(--color-text)]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t hairline pt-4 font-mono text-xs uppercase tracking-[0.12em]">
                <span className="block font-medium text-[var(--color-primary)]">
                  {item.guestName}
                </span>
                <span className="mt-1 block text-[var(--color-muted)]">
                  {item.treatment} · {item.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
