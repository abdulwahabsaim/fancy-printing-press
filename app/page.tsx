// FILE: app/page.tsx

import Header from "@/components/site/header";
import Hero from "@/components/site/hero";
import Services from "@/components/site/services";
import Values from "@/components/site/values";
import Showcase from "@/components/site/showcase";
import Testimonials from "@/components/site/testimonials";
import Steps from "@/components/site/steps";
import Quote from "@/components/site/quote";
import Contact from "@/components/site/contact";
import Footer from "@/components/site/footer";
import WhatsAppFloat from "@/components/site/whatsapp-float";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Values />
        <Showcase />
        <Testimonials />
        <Steps />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
