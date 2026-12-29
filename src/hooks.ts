import { useEffect, useState } from "react";

/**
 * Плавное появление блоков при скролле.
 *
 * Скрытое состояние назначается только после первого скролла и только тем
 * элементам, которые в этот момент находятся ниже экрана. Благодаря этому
 * контент никогда не «застревает» невидимым: без взаимодействия страница
 * полностью отрисована, а при прокрутке блоки мягко выезжают снизу.
 */
export function useScrollReveal() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    let armed = false;
    const timers: number[] = [];

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.dataset.rv = "in";
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
          // После анимации убираем служебный атрибут, чтобы не мешать hover-переходам
          timers.push(window.setTimeout(() => el.removeAttribute("data-rv"), delay + 1500));
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
    );

    const arm = () => {
      if (armed) return;
      armed = true;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top > vh) {
          el.dataset.rv = "pending";
          io.observe(el);
        }
      });
    };

    window.addEventListener("scroll", arm, { passive: true, once: true });

    return () => {
      window.removeEventListener("scroll", arm);
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      document.querySelectorAll("[data-rv]").forEach((el) => el.removeAttribute("data-rv"));
    };
  }, []);
}

export type OpenStatus = { open: boolean; text: string } | null;

const OPEN_MIN = 10 * 60;
const CLOSE_MIN = 22 * 60;

function computeStatus(): OpenStatus {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Novosibirsk",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());
    const h = Number(parts.find((p) => p.type === "hour")?.value) % 24;
    const m = Number(parts.find((p) => p.type === "minute")?.value);
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    const now = h * 60 + m;
    const open = now >= OPEN_MIN && now < CLOSE_MIN;
    return open
      ? { open, text: "Сейчас открыто · до\u00A022:00" }
      : { open, text: "Сейчас закрыто · откроемся в\u00A010:00" };
  } catch {
    return null;
  }
}

/** Открыта ли бургерная прямо сейчас — по новосибирскому времени. */
export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(computeStatus);
  useEffect(() => {
    const id = window.setInterval(() => setStatus(computeStatus()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

/** true, когда страница прокручена дальше порога. */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}
