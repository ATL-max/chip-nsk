import { ADDRESS, PHONE, PHONE_LINK } from "../data/content";

interface FooterProps {
  spicy: boolean;
}

export default function Footer({ spicy }: FooterProps) {
  return (
    <footer className="border-t border-line bg-smoke">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-hot font-display text-[9px] font-black text-carbon">
            {spicy ? "18+" : "54"}
          </span>
          <div className="leading-tight">
            <span className="font-display text-sm font-extrabold uppercase tracking-wide text-bone">
              CarHub<span className="text-hot">54</span>
            </span>
            <p className="text-[10px] text-fog/75">
              {spicy
                ? "Все шутки намеренные, запчасти настоящие, совпадения с бывшей случайны."
                : `Авторазбор и б/у запчасти · ${ADDRESS}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] text-fog">
          <span>{ADDRESS}</span>
          <a
            href={PHONE_LINK}
            className="font-semibold text-bone transition-colors hover:text-hot"
          >
            {PHONE}
          </a>
          <span className="text-fog/60">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
