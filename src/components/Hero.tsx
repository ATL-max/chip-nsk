import { useEffect, useRef } from "react";
import type React from "react";
import heroImg from "../assets/img/hero.webp";
import { contacts } from "../data";
import { useOpenStatus } from "../hooks";
import { BrandLogo } from "./Logo";
import { Arrow, StatusBadge } from "./ui";

export function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);
  const status = useOpenStatus();

  // Лёгкий параллакс бургера при прокрутке
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0) scale(${(1 + y * 0.00012).toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink">
      {/* Жар углей: тёплое свечение и искры */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="ember-glow -bottom-[25%] right-[-5%] h-[55vh] w-[60vw] max-lg:hidden" />
        <div className="ember-glow -bottom-[30%] -left-[15%] h-[60vh] w-[50vw] opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#ff5a1f]/15 to-transparent" />
        <span
          className="spark"
          style={{ left: "52%", "--t": "7s", "--dl": "0s", "--x": "-40px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "61%", "--t": "9s", "--dl": "1.5s", "--x": "30px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "70%", "--t": "6.5s", "--dl": "3s", "--x": "-20px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "78%", "--t": "8s", "--dl": "0.8s", "--x": "50px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "86%", "--t": "10s", "--dl": "2.2s", "--x": "-30px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "93%", "--t": "7.5s", "--dl": "4s", "--x": "20px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "66%", "--t": "11s", "--dl": "5s", "--x": "-60px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "82%", "--t": "9.5s", "--dl": "6s", "--x": "40px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "57%", "--t": "8.5s", "--dl": "3.6s", "--x": "60px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "74%", "--t": "12s", "--dl": "7s", "--x": "-10px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "12%", "--t": "10s", "--dl": "2s", "--x": "30px" } as React.CSSProperties}
        />
        <span
          className="spark"
          style={{ left: "30%", "--t": "12s", "--dl": "5.5s", "--x": "-30px" } as React.CSSProperties}
        />
      </div>

      <div className="wrap flex flex-1 flex-col justify-center pb-10 pt-20 lg:pt-24">
        {/* Фото */}
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-glow" />
          <BrandLogo className="hero-stamp hero-fade" />
          <div className="burger-in">
            <div className="burger-float">
              <img
                ref={imgRef}
                src={heroImg}
                alt=""
                width={960}
                height={1102}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* Текст */}
        <div className="relative z-10 -mt-1 sm:-mt-4 lg:mt-0">
          <p
            className="label hero-fade mb-5 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 !text-[0.75rem] text-accent sm:!text-[0.8125rem] lg:mb-7"
            style={{ animationDelay: "80ms" }}
          >
            <span className="dot-live h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="sm:hidden">Бургеры на&nbsp;углях · с&nbsp;2016</span>
            <span className="max-sm:hidden">Бургеры на угольном гриле · с&nbsp;2016</span>
          </p>

          <h1 className="display t-hero">
            <span className="hero-mask">
              <span className="hero-line" style={{ animationDelay: "120ms" }}>
                Быки,
              </span>
            </span>{" "}
            <span className="hero-mask">
              <span className="hero-line" style={{ animationDelay: "210ms" }}>
                булки
              </span>
            </span>{" "}
            <span className="hero-mask">
              <span className="hero-line" style={{ animationDelay: "300ms" }}>
                и <span className="fire">угли</span>
              </span>
            </span>
          </h1>

          <p
            className="hero-fade mt-5 max-w-[30ch] text-lg font-semibold leading-snug text-bone sm:text-[1.375rem] lg:mt-7 lg:max-w-none"
            style={{ animationDelay: "520ms" }}
          >
            Фабрика Бургеров&nbsp;— <span className="text-accent">вкус, который запоминается</span>
          </p>

          <div
            className="hero-fade mt-7 grid grid-cols-2 gap-3 max-[360px]:grid-cols-1 sm:flex sm:flex-wrap sm:gap-4 lg:mt-8"
            style={{ animationDelay: "640ms" }}
          >
            <a href="#order" className="btn btn-primary max-sm:!px-3 max-sm:!text-[0.875rem]">
              Заказать
              <Arrow />
            </a>
            <a href="#menu" className="btn btn-ghost max-sm:!px-3 max-sm:!text-[0.875rem]">
              Смотреть меню
            </a>
          </div>
        </div>
      </div>

      {/* Полоса фактов */}
      <div
        className="hero-fade relative z-10 border-t border-white/10 bg-ink/60 backdrop-blur-sm"
        style={{ animationDelay: "800ms" }}
      >
        <dl className="wrap label !font-semibold !normal-case !tracking-normal !text-[0.9375rem] grid grid-cols-2 gap-x-6 gap-y-4 py-5 text-ash lg:grid-cols-3">
          <div>
            <dt className="sr-only">Адрес</dt>
            <dd>
              <span className="text-bone">{contacts.street}</span>
              <span className="max-sm:hidden"> · {contacts.city}</span>
            </dd>
          </div>
          <div className="max-lg:text-right lg:text-center">
            <dt className="sr-only">Время работы</dt>
            <dd>
              Ежедневно <span className="text-bone">{contacts.hoursShort}</span>
            </dd>
          </div>
          <div className="max-lg:col-span-2 lg:text-right">
            <dt className="sr-only">Статус</dt>
            <dd>
              <StatusBadge status={status} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
