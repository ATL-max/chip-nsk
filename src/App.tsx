import { useState } from "react";
import AgeGate from "./components/AgeGate";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Theses from "./components/Theses";
import HotParts from "./components/HotParts";
import BuyoutCalc from "./components/BuyoutCalc";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

const STORAGE_KEY = "ch54-gate-v2";

export default function App() {
  const [entered, setEntered] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  const [spicy, setSpicy] = useState(() => {
    try {
      return localStorage.getItem("ch54-spicy") !== "0";
    } catch {
      return true;
    }
  });

  const handleConfirm = (withSpice: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
      localStorage.setItem("ch54-spicy", withSpice ? "1" : "0");
    } catch {
      /* ignore */
    }
    setSpicy(withSpice);
    setEntered(true);
  };

  const toggleSpicy = () => {
    setSpicy((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("ch54-spicy", next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-carbon font-body text-bone">
      {!entered && <AgeGate onConfirm={handleConfirm} />}
      <Navbar spicy={spicy} onToggleSpicy={toggleSpicy} />
      <main>
        <Hero spicy={spicy} />
        <Theses spicy={spicy} />
        <HotParts spicy={spicy} />
        <BuyoutCalc spicy={spicy} />
        <Contacts spicy={spicy} />
      </main>
      <Footer spicy={spicy} />
    </div>
  );
}
