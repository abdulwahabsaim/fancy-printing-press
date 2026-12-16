import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { address, formatPhone, hours, team, waLink } from "@/lib/contact";
import { WhatsAppIcon } from "./whatsapp-icon";

// The brand band: the logo's navy and gold, carried on into the footer.
export default function Contact() {
  return (
    <section id="contact" className="bg-brand py-20 text-white md:py-28">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-5">
            <h2 className="headline text-[clamp(2.25rem,4.4vw,3.5rem)] text-white">
              Visit the shop, or message us.
              <span className="text-gold"> We answer ourselves.</span>
            </h2>

            <dl className="mt-10 space-y-6">
              <div className="flex gap-4">
                <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-pill bg-white/10 text-gold">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Shop</span>
                </dt>
                <dd className="pt-2.5 text-[1.125rem] leading-snug">
                  {address.line},<br />
                  {address.area}
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-pill bg-white/10 text-gold">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Open</span>
                </dt>
                <dd className="pt-2.5 text-[1.125rem] leading-snug">{hours}</dd>
              </div>
            </dl>

            <a
              href={address.maps}
              target="_blank"
              rel="noopener"
              className="btn btn-gold mt-10 self-start"
            >
              Get directions
              <ArrowUpRight className="h-[1.125rem] w-[1.125rem]" />
            </a>
          </div>

          <ul className="flex flex-col gap-3 lg:col-span-7">
            {team.map((person) => (
              <li
                key={person.name}
                className="flex flex-col gap-5 rounded-card border border-white/10 bg-white/[0.06] p-6 transition-colors hover:bg-white/[0.09] sm:flex-row sm:items-center"
              >
                <span
                  aria-hidden="true"
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-pill bg-gold text-[1.25rem] font-semibold text-brand"
                >
                  {person.short.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[1.25rem] font-semibold tracking-[-0.01em]">{person.name}</p>
                  <p className="text-[0.9375rem] text-white/60">{person.role}</p>
                  <a
                    href={`tel:+${person.number}`}
                    className="mt-1 inline-flex min-h-11 items-center gap-2 text-[1rem] tabular-nums text-white/85 hover:text-gold"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {formatPhone(person.number)}
                  </a>
                </div>
                <a
                  href={waLink(person.number, `Hello Mr. ${person.short}, I would like a price for a print job.`)}
                  target="_blank"
                  rel="noopener"
                  className="btn w-full bg-white text-brand hover:bg-white/90 sm:w-auto"
                >
                  <WhatsAppIcon className="h-[1.125rem] w-[1.125rem] text-whatsapp" />
                  Message {person.short}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="tile mt-12 aspect-[4/3] sm:aspect-[21/9] lg:mt-16">
          <iframe
            title="Map of Bank More, Gujranwala Cantt"
            src="https://www.google.com/maps?q=Bank+More+Gujranwala+Cantt&z=16&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
