import Image from "next/image";
import { SIZES } from "@/lib/sizes";

const photos = [
  { src: "/img/brand-standee.webp", alt: "A Fancy Printing Press display standee in a shopping centre", cls: "lg:col-span-7 lg:row-span-2", pos: "object-center" },
  { src: "/img/brand-cards.webp", alt: "Fancy Printing Press business cards in navy and gold", cls: "lg:col-span-5", pos: "object-[35%_50%]" },
  { src: "/img/brand-bag.webp", alt: "A paper carry bag printed with the Fancy Printing Press logo", cls: "lg:col-span-5", pos: "object-[50%_45%]" },
];

export default function Showcase() {
  return (
    <section id="work" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="headline max-w-[44rem] text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">
          One logo, on everything.
          <span className="text-sub"> Cards, bags and displays that match. This is our own.</span>
        </h2>

        <div className="mt-12 grid gap-4 lg:h-[36rem] lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          {photos.map((p) => (
            <div key={p.src} className={`group ${p.cls}`}>
              <div className="tile zoom aspect-[4/3] lg:aspect-auto lg:h-full">
                <Image src={p.src} alt={p.alt} fill sizes={SIZES.half} className={`object-cover ${p.pos}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
