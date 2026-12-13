import { useState } from "react";

import { products, type Product } from "@/data/ipt";

import { ButtonLink, Reveal, SectionHeading, SITE, Tilt } from "./primitives";

const gallery = products.filter((p) => p.gallery);

function ProductMark({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="grid size-16 place-items-center overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-glow)]">
      {product.icon && !failed ? (
        <img
          src={product.icon}
          alt=""
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-2xl font-black text-primary-glow">{product.nameFa.slice(0, 1)}</span>
      )}
    </div>
  );
}

export function Gallery() {
  return (
    <section id="products" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="APPLICATION GALLERY"
          title="جهان‌هایی که ساخته‌ایم."
          lead="محصولاتی با هویت و مأموریت متفاوت، ساخته‌شده با فناوری مشترک AppOn."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((p, i) => {
            const explore = `${SITE}/discovery?mode=discover&product=${p.id}`;
            return (
              <Reveal key={p.id} delay={(i % 3) * 110}>
                <Tilt className="glass h-full rounded-3xl p-6" max={10}>
                  <article className="preserve-3d flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <a href={explore} aria-label={`کاوش در ${p.nameFa}`} className="z-pop-3 block">
                        <ProductMark product={p} />
                      </a>
                      <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">محصول مالکیتی</span>
                    </div>
                    <h3 className="z-pop-2 mt-5 text-2xl font-extrabold">
                      <a href={explore} className="transition-colors hover:text-primary-glow">
                        {p.nameFa}
                      </a>
                    </h3>
                    <p className="z-pop-1 mt-2 line-clamp-2 min-h-14 text-sm leading-7 text-muted-foreground">{p.description}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-sm">
                      <a href={explore} className="font-bold text-primary-glow hover:underline">
                        کاوش در محصول ←
                      </a>
                      {p.website ? (
                        <a href={p.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                          وب‌سایت ↗
                        </a>
                      ) : null}
                      {p.appUrl ? (
                        <a href={p.appUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                          دانلود اپ ↗
                        </a>
                      ) : null}
                      {p.pwaUrl ? (
                        <a href={p.pwaUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                          ورود به PWA ↗
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Tilt>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <ButtonLink href={`${SITE}/apps`} variant="ghost">
            نمایش همه محصولات
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
