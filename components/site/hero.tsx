import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { SIZES } from "@/lib/sizes";

// The hero is exactly one screen: the words take what they need and the
// photograph fills the rest, down to the fold.
export default function Hero() {
  return (
    <section
      id="top"
      className="flex h-[calc(100svh-4rem)] min-h-[38rem] flex-col pb-6 pt-10 md:pb-8 md:pt-14"
    >
      <div className="wrap shrink-0 text-center">
        <h1 className="headline enter mx-auto max-w-[56rem] text-[clamp(2.5rem,5.2vw,4.5rem)] text-ink">
          Everything you need, printed.
        </h1>
        <p className="enter d1 mx-auto mt-4 max-w-[38rem] text-[clamp(1.0625rem,1.5vw,1.3125rem)] leading-snug text-sub">
          Business cards, wedding cards, banners, books and stamps. Printed at Bank More,
          Gujranwala Cantt, for over 20 years.
        </p>
        <div className="enter d2 mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-6">
          <a href="#quote" className="btn btn-navy w-full sm:w-auto">
            Get a quote
          </a>
          <a href="#services" className="link">
            Browse services
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="wrap mt-8 flex min-h-0 flex-1 md:mt-10">
        <div className="tile enter d3 min-h-[12rem] w-full flex-1">
          <Image
            src="/img/brand-sign.webp"
            alt="The Fancy Printing Press sign outside the shop"
            fill
            priority
            sizes={SIZES.full}
            className="object-cover object-[40%_45%]"
          />
        </div>
      </div>
    </section>
  );
}
