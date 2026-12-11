import { siteConfig } from "@/site.config";

export function MarqueeStrip() {
  const phrase = siteConfig.marquee.phrase;
  const items = Array.from({ length: 8 }, () => phrase);

  return (
    <div
      aria-label="Restaurant motto strip"
      className="overflow-hidden border-y border-[#F5EFE6]/15 bg-[#14110F] py-5"
    >
      <div className="flex w-max animate-ember-marquee items-center gap-10 whitespace-nowrap">
        {items.map((text, idx) => (
          <span
            key={idx}
            className="font-display text-2xl italic tracking-wide text-[#F5EFE6] sm:text-3xl"
          >
            {text.split("•").map((part, pIdx, arr) => (
              <span key={pIdx}>
                {part}
                {pIdx < arr.length - 1 && (
                  <span className="mx-2 text-[#E85D2A]">•</span>
                )}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
