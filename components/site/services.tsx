"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { services, type Service } from "@/lib/data";
import { SIZES } from "@/lib/sizes";
import ServiceSheet from "./service-sheet";

export default function Services() {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="headline max-w-[40rem] text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">
          Everything we print.
          <span className="text-sub"> Eight services, one shop.</span>
        </h2>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((service) => (
            <li key={service.slug}>
              <button
                type="button"
                onClick={() => setActive(service)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col overflow-hidden rounded-card bg-grey text-left transition-transform duration-300 ease-out hover:-translate-y-0.5"
              >
                <span className="block px-6 pb-5 pt-6">
                  <span className="block text-[1.3125rem] font-semibold leading-tight tracking-[-0.01em] text-ink">
                    {service.title}
                  </span>
                  <span className="mt-2 block text-[0.9375rem] leading-snug text-sub">
                    {service.shortDescription}
                  </span>
                </span>
                <span className="zoom relative mt-auto block aspect-[4/3] w-full">
                  <Image src={service.image} alt="" fill sizes={SIZES.quarter} className="object-cover" />
                </span>
                <span className="flex items-center justify-between px-6 py-4">
                  <span className="text-[0.9375rem] text-sub">{service.subServices.length} options</span>
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 place-items-center rounded-pill bg-ink text-page transition-colors duration-200 group-hover:bg-navy group-hover:text-white dark:group-hover:text-brand"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ServiceSheet service={active} onClose={() => setActive(null)} />
    </section>
  );
}
