import { useCallback, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TermTicker } from "./components/Ticker";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Tuning } from "./components/Tuning";
import { WhyUs } from "./components/WhyUs";
import { Process } from "./components/Process";
import { Reviews } from "./components/Reviews";
import { Contacts } from "./components/Contacts";
import { Footer } from "./components/Footer";
import { BackToTop, MobileCallBar, SocialFab } from "./components/Overlays";
import type { ContactRequest, ContactRequestInput } from "./types";

export default function App() {
  const [pending, setPending] = useState<ContactRequest | null>(null);

  const openContacts = useCallback((req?: ContactRequestInput) => {
    if (req && (req.service || req.message)) {
      setPending({ ...req, nonce: Date.now() });
    }
    // Даём React обновить форму и плавно скроллим к контактам
    window.setTimeout(() => {
      document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 font-sans text-slate-100">
      <div className="noise-overlay" aria-hidden="true" />

      <Header onOrder={() => openContacts()} />

      <main>
        <Hero onOrder={() => openContacts()} />
        <TermTicker />
        <About onOrder={() => openContacts()} />
        <Services onSelect={(service) => openContacts({ service })} />
        <Tuning onSelect={(req) => openContacts(req)} />
        <WhyUs />
        <Process onOrder={() => openContacts()} />
        <Reviews />
        <Contacts pending={pending} />
      </main>

      <Footer />

      {/* Отступ под фиксированную мобильную панель вызова */}
      <div className="h-[74px] md:hidden" aria-hidden="true" />
      <MobileCallBar onOrder={() => openContacts()} />
      <SocialFab />
      <BackToTop />
    </div>
  );
}
