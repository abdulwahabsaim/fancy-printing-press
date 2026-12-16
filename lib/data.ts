// FILE: lib/data.ts
// Every service and option shown on the page. Pictures live in public/img
// and are produced by scripts/prepare_images.py (one 4:3 frame for all).

export type SubService = {
  title: string;
  description: string;
  image: string;
};

export type Audience = "business" | "events" | "students";

export const audiences: { id: Audience | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "business", label: "Shops and offices" },
  { id: "events", label: "Weddings and events" },
  { id: "students", label: "Students and schools" },
];

export type Service = {
  slug: string;
  for: Audience[];
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  subServices: SubService[];
};

const img = (name: string) => `/img/${name}.webp`;

export const services: Service[] = [
  {
    slug: "business-id-cards",
    for: ["business", "students"],
    title: "Business and ID cards",
    shortDescription: "Business cards in digital or offset, and PVC ID cards for staff and students.",
    longDescription:
      "Digital printing for short runs and quick changes, offset for large quantities with even colour, and waterproof PVC cards for staff, members and students.",
    image: img("business-cards"),
    subServices: [
      { title: "Digital business cards", description: "Short runs with sharp, bright colour. Good for a first batch or a new design.", image: img("cards-digital") },
      { title: "Offset business cards", description: "Even colour across large quantities, for teams and established brands.", image: img("cards-offset") },
      { title: "PVC ID cards", description: "Durable, waterproof plastic cards for employees, members and students.", image: img("id-cards") },
    ],
  },
  {
    slug: "greeting-wedding-cards",
    for: ["events"],
    title: "Wedding and greeting cards",
    shortDescription: "Invitations and cards for weddings, birthdays, Eid and company events.",
    longDescription:
      "Wedding invitations on heavy card stock, and greeting cards for birthdays, holidays and company events, designed with you or printed from your file.",
    image: img("wedding"),
    subServices: [
      { title: "Wedding cards", description: "Invitations on premium card stock, designed to match the occasion.", image: img("wedding-cards") },
      { title: "Greeting cards", description: "Cards for holidays, birthdays and corporate events.", image: img("greeting-cards") },
    ],
  },
  {
    slug: "marketing-materials",
    for: ["business", "events"],
    title: "Flyers, posters and stickers",
    shortDescription: "Flyers, posters and sticker labels to promote a shop, event or product.",
    longDescription:
      "Flyers in digital or offset, posters for events and shop windows, and sticker labels for products and packaging.",
    image: img("marketing"),
    subServices: [
      { title: "Flyers, digital", description: "Short runs and quick turnarounds with sharp colour.", image: img("flyers-digital") },
      { title: "Flyers, offset", description: "Lower cost per piece for large distributions.", image: img("flyers-offset") },
      { title: "Posters", description: "Large prints for events, adverts and notice boards.", image: img("marketing") },
      { title: "Sticker labels", description: "Die-cut labels for products and packaging.", image: img("sticker-labels") },
      { title: "Stickers by A3 sheet", description: "Several designs on one sheet to keep the cost down.", image: img("sticker-a3") },
      { title: "Birthday stickers", description: "Personalised stickers for parties and gift bags.", image: img("birthday-stickers") },
    ],
  },
  {
    slug: "banners-displays",
    for: ["business", "events"],
    title: "Banners and displays",
    shortDescription: "Flex banners, roll-up and X-stands for shopfronts, events and exhibitions.",
    longDescription:
      "Weather-resistant flex for shopfronts and events, plus roll-up and X-stands you can carry to a stall or an exhibition and set up in a minute.",
    image: img("banners"),
    subServices: [
      { title: "Flex banner", description: "Vinyl banners for indoor or outdoor use, with finishing included.", image: img("flex-banner") },
      { title: "Flex with X-stand", description: "A light, portable stand for events and shop counters.", image: img("flex-x-stand") },
      { title: "Roll-up banner", description: "A retractable stand that packs into its own case.", image: img("flex-rollup") },
      { title: "Display accessories", description: "Brochure holders and stands to go with your prints.", image: img("display-accessories") },
    ],
  },
  {
    slug: "book-thesis-printing",
    for: ["students"],
    title: "Books and thesis binding",
    shortDescription: "Thesis hard covers, book binding, booklets and bound notebooks.",
    longDescription:
      "Hard cover binding for theses and books, saddle-stitched booklets for programmes and catalogues, and tape or press binding for reports and notebooks.",
    image: img("books"),
    subServices: [
      { title: "Thesis hard cover", description: "Hard cover binding to submit your research in.", image: img("thesis") },
      { title: "Hard cover book binding", description: "Durable binding for books, reports and portfolios.", image: img("books") },
      { title: "Booklet printing", description: "Saddle-stitched booklets for programmes, catalogues and manuals.", image: img("booklet") },
      { title: "Tape bind notebook", description: "A simple, tidy binding for reports and notebooks.", image: img("tape-bind") },
      { title: "Press bind notebook", description: "A firmer binding for documents that get handled often.", image: img("press-bind") },
    ],
  },
  {
    slug: "rubber-stamps",
    for: ["business"],
    title: "Rubber stamps",
    shortDescription: "Self-inking Shinny stamps, round company stamps and embossing seals.",
    longDescription:
      "Self-inking Shinny stamps that give a clean impression every time, round company stamps, and embossing seals for official documents.",
    image: img("stamps"),
    subServices: [
      { title: "Shinny Handy S-724", description: "A compact, pocket-sized stamp.", image: img("stamp-s724") },
      { title: "Shinny Printer S-824", description: "An everyday office stamp with a clear impression.", image: img("stamp-s824") },
      { title: "Shinny Printer S-844", description: "A larger plate for longer text or a logo.", image: img("stamp-s844") },
      { title: "Shinny E-916", description: "A heavy-duty stamp built for daily use.", image: img("stamp-e916") },
      { title: "Round stamp", description: "For company logos, monograms and official marks.", image: img("stamp-round") },
      { title: "Embossing seal", description: "A raised company or personal seal for official papers.", image: img("stamp-seal") },
    ],
  },
  {
    slug: "office-stationery",
    for: ["business"],
    title: "Letterheads",
    shortDescription: "Company letterheads in digital or offset, printed to match your cards.",
    longDescription:
      "Letterheads printed to match the rest of your stationery: digital for small quantities, offset for bulk orders with exact colour.",
    image: img("letterhead"),
    subServices: [
      { title: "Letterhead, digital", description: "Small quantities with a quick turnaround.", image: img("letterhead-digital") },
      { title: "Letterhead, offset", description: "Bulk orders with precise colour matching.", image: img("letterhead") },
    ],
  },
  {
    slug: "specialty-items",
    for: ["business", "events"],
    title: "Mugs and bags",
    shortDescription: "Printed mugs, heat-reveal magic mugs and non-woven carry bags.",
    longDescription:
      "Full-colour mugs with a logo or a photo, magic mugs that reveal the design when filled with something hot, and reusable non-woven bags with your name on them.",
    image: img("mug"),
    subServices: [
      { title: "Printed mug", description: "Full-colour print on a ceramic mug, for logos and photos.", image: img("mug") },
      { title: "Magic mug", description: "The design appears when a hot drink is poured in.", image: img("magic-mug") },
      { title: "Non-woven bags", description: "Reusable carry bags printed with your logo.", image: img("bags") },
    ],
  },
];

export const productCount = services.reduce((n, s) => n + s.subServices.length, 0);
