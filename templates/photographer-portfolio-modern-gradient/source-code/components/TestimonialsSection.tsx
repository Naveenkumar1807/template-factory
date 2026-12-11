import { siteConfig } from "@/site.config";

export function TestimonialsSection() {
  const { testimonialsSection } = siteConfig;

  return (
    <section id="notes" className="border-b border-gallery-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-gallery-border pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-indigo">
              {testimonialsSection.indexLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-gallery-text sm:text-4xl">
              {testimonialsSection.heading}
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {testimonialsSection.pressMentions.map((pub) => (
              <span
                key={pub}
                className="font-mono text-[11px] tracking-[0.2em] text-gallery-muted"
              >
                {pub}
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Pull-Quotes */}
        <div className="mt-10 divide-y divide-gallery-border">
          {testimonialsSection.notes.map((note, index) => (
            <blockquote
              key={note.id}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-gallery-amber">
                  0{index + 1} / {note.city}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-gallery-text">
                  {note.client}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-gallery-muted">
                  {note.commission}
                </p>
              </div>
              <p className="font-display text-xl font-medium leading-snug text-gallery-text sm:text-2xl lg:col-span-9">
                &ldquo;{note.quote}&rdquo;
              </p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
