"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { quoteLink } from "@/lib/contact";
import { WhatsAppIcon } from "./whatsapp-icon";

// Appears once the hero has scrolled away, and steps aside over the contact block.
export default function WhatsAppFloat() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Step aside where the page already offers WhatsApp: the form and the contact band.
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setAtContact(seen.size > 0);
      },
      { rootMargin: "0px 0px -30% 0px" }
    );
    ["quote", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !atContact;

  return (
    <a
      href={quoteLink()}
      target="_blank"
      rel="noopener"
      aria-label="Get a price on WhatsApp"
      tabIndex={show ? 0 : -1}
      className={cn(
        "fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-float transition-all duration-300 hover:-translate-y-0.5 active:scale-95 md:bottom-8 md:right-8",
        show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
