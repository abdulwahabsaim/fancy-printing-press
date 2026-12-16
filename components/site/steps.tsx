import { ChevronRight } from "lucide-react";

const steps = [
  {
    title: "Tell us what you need",
    text: "Pick a product below or send a message: what it is, how many, and any size or paper you have in mind.",
  },
  {
    title: "Approve the price and design",
    text: "We reply on WhatsApp with the options and a price. Send your file, or a photo of an old print to repeat.",
  },
  {
    title: "Collect from Bank More",
    text: "Pick up your order at the shop near the TCS office in Gujranwala Cantt.",
  },
];

export default function Steps() {
  return (
    <section id="how" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="headline max-w-[44rem] text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">
          Ordering takes three steps.
          <span className="text-sub"> No account, no forms to post.</span>
        </h2>

        <ol className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="headline block text-[3.5rem] leading-none text-gold-deep">{i + 1}</span>
              <h3 className="mt-5 text-[1.3125rem] font-semibold leading-tight tracking-[-0.01em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[22rem] text-[1rem] leading-relaxed text-sub">{step.text}</p>
            </li>
          ))}
        </ol>

        <a href="#quote" className="link mt-10">
          Start with step one
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
