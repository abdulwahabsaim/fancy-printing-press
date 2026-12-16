import Image from "next/image";
import { address, hours } from "@/lib/contact";

const links = [
  { name: "Services", href: "#services" },
  { name: "Our work", href: "#work" },
  { name: "Get a quote", href: "#quote" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand text-[0.875rem] text-white/60">
      <div className="wrap py-12">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-8 md:flex-row md:items-start md:justify-between">
          <a href="#top" className="flex min-h-11 items-center gap-2.5 self-start">
            <Image src="/img/logo-mark.png" alt="" width={32} height={32} className="h-8 w-8 rounded-lg bg-white p-0.5" />
            <span className="text-[1rem] font-semibold text-white">Fancy Printing Press</span>
          </a>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-gold">
                {l.name}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-2 pt-6 md:flex-row md:justify-between">
          <p>
            {address.line}, {address.area} · {hours}
          </p>
          <p>© {new Date().getFullYear()} Fancy Printing Press</p>
        </div>
      </div>
    </footer>
  );
}
