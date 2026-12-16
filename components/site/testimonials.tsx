import { Star } from "lucide-react";
import { layoutSamples, testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  const real = testimonials.length > 0;
  // Samples exist only to judge the layout locally; a live build without
  // real reviews shows no section at all.
  if (!real && process.env.NODE_ENV === "production") return null;
  const items = real ? testimonials : layoutSamples;

  return (
    <section id="reviews" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="headline max-w-[44rem] text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">
          What our clients say.
          <span className="text-sub"> From people we have printed for.</span>
        </h2>

        {!real && (
          <p className="mt-6 inline-flex rounded-pill bg-grey px-4 py-2 text-[0.875rem] text-sub">
            Layout preview with sample text. Hidden on the live site until real reviews are added
            in lib/testimonials.ts.
          </p>
        )}

        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {items.map((t, i) => (
            <li key={i} className="flex flex-col rounded-card bg-grey p-7">
              {t.rating && (
                <div className="mb-4 flex gap-0.5 text-gold-deep" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
              )}
              <blockquote className="flex-1 text-[1.1875rem] leading-snug text-ink">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-[0.9375rem] font-semibold text-ink">{t.name}</p>
                {t.detail && <p className="text-[0.875rem] text-sub">{t.detail}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
