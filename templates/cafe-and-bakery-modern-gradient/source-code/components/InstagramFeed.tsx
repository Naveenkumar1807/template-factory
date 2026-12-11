import Image from "next/image";
import { ArrowUpRight, Heart, Instagram } from "lucide-react";
import { siteConfig } from "@/site.config";

export function InstagramFeed() {
  const { eyebrow, title, subtitle, ctaLabel, posts } =
    siteConfig.instagramSection;

  return (
    <section id="instagram" className="border-t border-border/80 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-roseberry">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {subtitle}
            </p>
          </div>

          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-roseberry/60 md:self-auto"
          >
            <Instagram className="h-4 w-4 text-roseberry" aria-hidden="true" />
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Bento Photo Mosaic */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {posts.map((post, idx) => {
            const spanClass =
              idx === 0
                ? "sm:col-span-2 lg:col-span-5 lg:row-span-2 min-h-[340px] lg:min-h-[460px]"
                : idx === 1
                  ? "lg:col-span-4 min-h-[220px]"
                  : idx === 2
                    ? "lg:col-span-3 min-h-[220px]"
                    : idx === 3
                      ? "lg:col-span-3 min-h-[220px]"
                      : "lg:col-span-4 min-h-[220px]";

            return (
              <a
                key={post.id}
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-[1.75rem] border border-border bg-surface ${spanClass}`}
              >
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm">
                      {post.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-white/90">
                      <Heart className="h-3.5 w-3.5 fill-white/80" aria-hidden="true" />
                      {post.likes}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-white/95 sm:text-sm">
                    {post.caption}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
