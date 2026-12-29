import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Menu } from "./components/Menu";
import { Order } from "./components/Order";
import { Reviews } from "./components/Reviews";
import { Tape } from "./components/Tape";
import { Why } from "./components/Why";
import { useScrollReveal } from "./hooks";

export default function App() {
  useScrollReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Перейти к содержимому
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Tape />
        <About />
        <Menu />
        <Why />
        <Reviews />
        <Tape tilt={1.5} />
        <Order />
      </main>
      <Footer />
    </>
  );
}
