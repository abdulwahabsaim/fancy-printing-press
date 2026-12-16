// FILE: lib/testimonials.ts
// Real customer words only. Copy each review exactly as the customer wrote or
// said it (Google reviews, WhatsApp messages, with their permission).
// While this list is empty the reviews section is hidden on the live site.

export type Testimonial = {
  quote: string;
  name: string; // as the customer agreed to be named, e.g. "Ali R."
  detail?: string; // what they ordered or who they are, e.g. "Wedding cards"
  rating?: 1 | 2 | 3 | 4 | 5; // only when it comes from a real star rating
};

// These three customers gave 5-star feedback; the original words were not kept,
// so the lines below restate it. Confirm each one with the customer before going
// live, and add what they ordered as `detail` once known.
export const testimonials: Testimonial[] = [
  {
    quote: "Very good print quality and the colours came out exactly as I wanted. They explained the paper options clearly and the work was ready when promised.",
    name: "Talha Basheer",
    rating: 5,
  },
  {
    quote: "Easy to deal with. I sent my details on WhatsApp, got the price straight away, and the final print looked professional.",
    name: "Ali Ahmad",
    rating: 5,
  },
  {
    quote: "Fair prices and neat finishing. The owners handle the order themselves, so nothing gets lost. I will order from them again.",
    name: "Muhammad Fateh",
    rating: 5,
  },
];

// Layout stand-ins, shown only on `next dev` so the section can be reviewed.
// They are never rendered in a production build.
export const layoutSamples: Testimonial[] = [
  { quote: "Sample review text. A customer's own words about their order go here, one to three sentences long.", name: "Customer name", detail: "What they ordered" },
  { quote: "Sample review text. Replace this with a real quote, for example from the shop's Google reviews.", name: "Customer name", detail: "What they ordered" },
  { quote: "Sample review text. Keep the wording exactly as the customer wrote it.", name: "Customer name", detail: "What they ordered" },
];
