// FILE: lib/contact.ts
// One place for every contact detail and WhatsApp link on the site.

const NADEEM = process.env.NEXT_PUBLIC_WHATSAPP_NADEEM ?? "923006484741";
const JAZIB = process.env.NEXT_PUBLIC_WHATSAPP_JAZIB ?? "923041568682";
const TAHIR = "923216474183";

export function waLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const mainNumber = NADEEM;

export const quoteLink = (topic?: string) =>
  waLink(
    NADEEM,
    topic
      ? `Hello FPP, I would like a price for ${topic}.`
      : "Hello FPP, I would like a price for a print job."
  );

export const team = [
  { name: "M Nadeem Ahmed", short: "Nadeem", role: "Founder and Director", number: NADEEM },
  { name: "Tahir Mehboob", short: "Tahir", role: "Co-Founder", number: TAHIR },
  { name: "Jazib Ahmad", short: "Jazib", role: "Operations Manager", number: JAZIB },
];

export const address = {
  line: "Bank More, near the TCS office",
  area: "Gujranwala Cantt",
  maps: "https://www.google.com/maps/search/?api=1&query=Fancy+Printing+Press+Bank+More+Gujranwala+Cantt",
};

export const hours = "Monday to Saturday, 9:00 to 19:00";

export function formatPhone(number: string) {
  // 923006484741 -> +92 300 6484741
  return `+${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
}
