"use client";

import { useEffect, useId, useRef, useState } from "react";
import { services } from "@/lib/data";
import { mainNumber, waLink } from "@/lib/contact";
import { cn } from "@/lib/utils";
import {
  Select as Dropdown,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WhatsAppIcon } from "./whatsapp-icon";

const PICK = "fpp:pick";

/** Put a product in the quote form and bring the form into view. */
export function pickProduct(title: string) {
  window.dispatchEvent(new CustomEvent(PICK, { detail: title }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("quote")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

const label = "block text-[0.9375rem] font-medium text-ink";
type Errors = { product?: string; quantity?: string };

export default function Quote() {
  const id = useId();
  const qtyRef = useRef<HTMLInputElement>(null);
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [file, setFile] = useState<"ready" | "not-yet">("ready");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onPick = (e: Event) => {
      setProduct((e as CustomEvent<string>).detail);
      setErrors((x) => ({ ...x, product: undefined }));
      setSent(false);
      window.setTimeout(() => qtyRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(PICK, onPick);
    return () => window.removeEventListener(PICK, onPick);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!product) next.product = "Choose what you would like printed.";
    if (!quantity.trim()) next.quantity = "Add a quantity, even a rough one.";
    setErrors(next);
    if (next.product || next.quantity) return;

    const lines = [
      "Hello FPP, I would like a price.",
      `Item: ${product}`,
      `Quantity: ${quantity.trim()}`,
      `Design file: ${file === "ready" ? "ready, I will attach it here" : "not ready yet"}`,
      details.trim() && `Details: ${details.trim()}`,
      name.trim() && `Name: ${name.trim()}`,
    ].filter(Boolean);
    window.open(waLink(mainNumber, lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="quote" className="bg-grey py-20 md:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2 className="headline text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">Get a quote in a minute.</h2>
          <p className="mt-4 text-[1.125rem] leading-snug text-sub">
            Tell us what you need. WhatsApp opens with your request written out, so you only
            attach your design and press send.
          </p>
        </div>

        <form
          onSubmit={submit}
          noValidate
          className="mx-auto mt-12 max-w-[42rem] rounded-tile bg-page p-6 sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
            <div>
              <label htmlFor={`${id}-product`} className={label}>
                What should we print?
              </label>
              <Dropdown
                value={product}
                onValueChange={(v) => {
                  setProduct(v);
                  setErrors((x) => ({ ...x, product: undefined }));
                }}
              >
                <SelectTrigger
                  id={`${id}-product`}
                  aria-invalid={!!errors.product}
                  aria-describedby={errors.product ? `${id}-product-err` : undefined}
                  className={cn(
                    "field mt-2 h-12 w-full shadow-none data-[size=default]:h-12 data-[placeholder]:text-sub/70 focus-visible:ring-0",
                    errors.product && "border-red"
                  )}
                >
                  <SelectValue placeholder="Choose a product" />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="max-h-[min(24rem,var(--radix-select-content-available-height))] rounded-input border-line bg-page shadow-float"
                >
                  {services.map((s) => (
                    <SelectGroup key={s.slug}>
                      <SelectLabel className="px-3 pb-1 pt-3 text-[0.8125rem] font-semibold text-sub">{s.title}</SelectLabel>
                      {s.subServices.map((sub) => (
                        <SelectItem key={sub.title} value={sub.title} className="min-h-10 rounded-lg px-3 text-[0.9375rem] focus:bg-grey">
                          {sub.title}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                  <SelectGroup>
                    <SelectLabel className="px-3 pb-1 pt-3 text-[0.8125rem] font-semibold text-sub">Other</SelectLabel>
                    <SelectItem value="Something else" className="min-h-10 rounded-lg px-3 text-[0.9375rem] focus:bg-grey">
                      Something else
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Dropdown>
              {errors.product && (
                <p id={`${id}-product-err`} className="mt-2 text-[0.875rem] text-red">
                  {errors.product}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${id}-qty`} className={label}>
                Quantity
              </label>
              <input
                ref={qtyRef}
                id={`${id}-qty`}
                inputMode="numeric"
                placeholder="e.g. 500"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setErrors((x) => ({ ...x, quantity: undefined }));
                }}
                aria-invalid={!!errors.quantity}
                aria-describedby={errors.quantity ? `${id}-qty-err` : undefined}
                className={cn("field mt-2 h-12", errors.quantity && "border-red")}
              />
              {errors.quantity && (
                <p id={`${id}-qty-err`} className="mt-2 text-[0.875rem] text-red">
                  {errors.quantity}
                </p>
              )}
            </div>
          </div>

          <fieldset className="mt-5">
            <legend className={label}>Is your design ready?</legend>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-input bg-grey p-1">
              {(
                [
                  ["ready", "Yes, I have it"],
                  ["not-yet", "Not yet"],
                ] as const
              ).map(([value, text]) => (
                <label
                  key={value}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-center rounded-lg text-[0.9375rem] font-medium transition-all duration-200",
                    file === value ? "bg-page text-ink shadow-float" : "text-sub hover:text-ink"
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-file`}
                    value={value}
                    checked={file === value}
                    onChange={() => setFile(value)}
                    className="sr-only"
                  />
                  {text}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <label htmlFor={`${id}-details`} className={label}>
              Details <span className="font-normal text-sub">(optional)</span>
            </label>
            <textarea
              id={`${id}-details`}
              rows={3}
              placeholder="Size, paper, colours, or when you need it"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="field mt-2 resize-y py-3 leading-snug"
            />
          </div>

          <div className="mt-5">
            <label htmlFor={`${id}-name`} className={label}>
              Your name <span className="font-normal text-sub">(optional)</span>
            </label>
            <input
              id={`${id}-name`}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field mt-2 h-12"
            />
          </div>

          <button type="submit" className="btn btn-navy mt-8 h-12 w-full">
            <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" />
            Send on WhatsApp
          </button>
          <p aria-live="polite" className="mt-3 min-h-[1.5rem] text-center text-[0.875rem] text-sub">
            {sent
              ? "WhatsApp opened with your request. Attach your file there and press send."
              : "Nothing is sent until you press send in WhatsApp."}
          </p>
        </form>
      </div>
    </section>
  );
}
