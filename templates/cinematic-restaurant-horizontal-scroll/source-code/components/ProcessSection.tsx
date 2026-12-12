import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { process } = siteConfig;

  return (
    <section
      id="process"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
              {process.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {process.heading}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              {process.subheading}
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {process.steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 75}>
              <li className="flex h-full flex-col border-t-2 border-line pt-6 transition-colors hover:border-ember">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-4xl font-semibold text-ember-ink">
                    {step.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
