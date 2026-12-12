import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { eyebrow, title, subtitle, steps } = siteConfig.processSection;

  return (
    <section
      id="process"
      className="border-t border-border/70 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted">
              {subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 70}>
              <article className="flex h-full flex-col justify-between rounded-[2rem] bg-surface/75 p-7 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <span className="gradient-text-warm font-display text-4xl font-semibold tracking-tight">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-jaggery">
                    {step.summary}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
