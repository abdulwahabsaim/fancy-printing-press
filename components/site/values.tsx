import { CalendarClock, Layers, MessageCircle, Sparkles } from "lucide-react";

// What the shop has always promised on its own site, said plainly.
const values = [
  {
    icon: CalendarClock,
    title: "20+ years at Bank More",
    text: "Two decades of printing for the shops, offices, schools and families of Gujranwala.",
  },
  {
    icon: Layers,
    title: "Offset and digital",
    text: "Digital for small, quick runs. Offset for large quantities with even colour from first sheet to last.",
  },
  {
    icon: Sparkles,
    title: "Premium quality",
    text: "Good paper, clean finishing and modern machines on every job, from one stamp to a thousand cards.",
  },
  {
    icon: MessageCircle,
    title: "Talk to the owners",
    text: "Ask questions and get your price on WhatsApp, straight from the people who run the press.",
  },
];

export default function Values() {
  return (
    <section id="why" className="bg-grey py-20 md:py-28">
      <div className="wrap">
        <h2 className="headline max-w-[44rem] text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">
          Why people come back.
          <span className="text-sub"> More than printers, partners in getting it right.</span>
        </h2>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col rounded-card bg-page p-7">
              <span className="grid h-12 w-12 place-items-center rounded-pill bg-brand text-gold">
                <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.75} />
              </span>
              <h3 className="mt-6 text-[1.3125rem] font-semibold leading-tight tracking-[-0.01em] text-ink">{title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-sub">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
