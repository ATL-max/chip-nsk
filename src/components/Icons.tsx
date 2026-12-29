import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const IconCpu = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" />
    <rect x="9.2" y="9.2" width="5.6" height="5.6" rx="1.2" />
    <path d="M9 1.8v2.4M15 1.8v2.4M9 19.8v2.4M15 19.8v2.4M1.8 9h2.4M1.8 15h2.4M19.8 9h2.4M19.8 15h2.4" />
  </Base>
);

export const IconElectric = (p: IconProps) => (
  <Base {...p}>
    <path d="M13 2 3.5 13.2c-.3.4 0 .9.5.9H11l-1.2 7.4c-.1.6.7.9 1 .4L20.5 10c.3-.4 0-.9-.5-.9H13l1.2-6.7c.1-.6-.7-.9-1.2-.4Z" />
  </Base>
);

export const IconDiagnostic = (p: IconProps) => (
  <Base {...p}>
    <rect x="2.5" y="4" width="19" height="13" rx="2.5" />
    <path d="M8 21h8M12 17v4" />
    <path d="m6 10 2.4-2.6 2.2 3.4L13.4 7 18 10.6" />
  </Base>
);

export const IconShieldCheck = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
    <path d="m9 12 2 2 4-4" />
  </Base>
);

export const IconTarget = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <circle cx="12" cy="12" r="5.4" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </Base>
);

export const IconSliders = (p: IconProps) => (
  <Base {...p}>
    <path d="M21 5h-3M10 5H3" />
    <path d="M21 12h-9M8 12H3" />
    <path d="M21 19h-5M12 19H3" />
    <circle cx="12" cy="5" r="2.2" />
    <circle cx="10" cy="12" r="2.2" />
    <circle cx="14" cy="19" r="2.2" />
  </Base>
);

export const IconAward = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="8.5" r="5.8" />
    <path d="M15.3 13.4 17 22l-5-2.8L7 22l1.7-8.6" />
    <path d="m9.4 8.5 1.8 1.8 3.5-3.6" />
  </Base>
);

export const IconPhone = (p: IconProps) => (
  <Base {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </Base>
);

export const IconMail = (p: IconProps) => (
  <Base {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3 7 8.1 5.4a1.6 1.6 0 0 0 1.8 0L21 7" />
  </Base>
);

export const IconMapPin = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="2.8" />
  </Base>
);

export const IconClock = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M12 7v5.2l3.4 2" />
  </Base>
);

export const IconArrowRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M4.5 12h15M13 5.5 19.5 12 13 18.5" />
  </Base>
);

export const IconArrowUp = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 19.5v-15M5.5 11 12 4.5 18.5 11" />
  </Base>
);

export const IconMenu = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 6h17M3.5 12h17M3.5 18h17" />
  </Base>
);

export const IconClose = (p: IconProps) => (
  <Base {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Base>
);

export const IconCheck = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Base>
);

export const IconCheckCircle = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="m8.2 12.2 2.6 2.6 5-5.4" />
  </Base>
);

export const IconStar = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2.2l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.27l-5.9 3.1 1.13-6.57L2.45 9.14l6.6-.96L12 2.2Z" />
  </svg>
);

export const IconChevronLeft = (p: IconProps) => (
  <Base {...p}>
    <path d="m15 18-6-6 6-6" />
  </Base>
);

export const IconChevronRight = (p: IconProps) => (
  <Base {...p}>
    <path d="m9 18 6-6-6-6" />
  </Base>
);

export const IconSearch = (p: IconProps) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="7.2" />
    <path d="m20.5 20.5-4.2-4.2" />
  </Base>
);

export const IconCar = (p: IconProps) => (
  <Base {...p}>
    <path d="M19 17h1.6c.8 0 1.4-.6 1.4-1.4v-2.2c0-.9-.6-1.6-1.4-1.9l-2.8-.9-1.4-2.6A2.4 2.4 0 0 0 14.3 6.7H6.4c-.9 0-1.7.5-2.1 1.3L2.9 10.6c-.3.5-.4 1-.4 1.5v3.5c0 .8.6 1.4 1.4 1.4H5" />
    <circle cx="7.5" cy="17" r="2" />
    <path d="M9.5 17h5" />
    <circle cx="16.5" cy="17" r="2" />
  </Base>
);

export const IconTruck = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 17.5V5.8c0-.7-.6-1.3-1.3-1.3H3.8c-.7 0-1.3.6-1.3 1.3v10.4c0 .7.6 1.3 1.3 1.3h1.7" />
    <path d="M8.8 17.5h5.2" />
    <path d="M14 8.5h3.6c.4 0 .8.2 1 .5l2.6 3.4c.2.2.3.5.3.8v3c0 .7-.6 1.3-1.3 1.3h-1.4" />
    <circle cx="7" cy="17.5" r="2" />
    <circle cx="17.5" cy="17.5" r="2" />
  </Base>
);

export const IconLock = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="10.5" width="16" height="10.5" rx="2.2" />
    <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
    <path d="M12 14.8v2.2" />
  </Base>
);

export const IconGauge = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 13.5 3.8-3.8" />
    <path d="M3.6 18.2a9.5 9.5 0 1 1 16.8 0" />
    <circle cx="12" cy="13.5" r="1.3" fill="currentColor" stroke="none" />
  </Base>
);

export const IconFuel = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 22V5.5A1.5 1.5 0 0 1 4.5 4H13a1.5 1.5 0 0 1 1.5 1.5V22" />
    <path d="M2.5 22h13" />
    <path d="M14.5 9.5h2.2a1.5 1.5 0 0 1 1.5 1.5v6.2a1.8 1.8 0 0 0 3.6 0V9.8c0-.5-.2-.9-.5-1.2L18.5 5.8" />
    <path d="M6.5 8h5" />
  </Base>
);

export const IconLeaf = (p: IconProps) => (
  <Base {...p}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6" />
  </Base>
);

export const IconWrench = (p: IconProps) => (
  <Base {...p}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
  </Base>
);

export const IconFlag = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 21V4" />
    <path d="M4 4h12.5l-2.2 3.5L16.5 11H4" />
  </Base>
);

export const IconWhatsapp = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export const IconSend = (p: IconProps) => (
  <Base {...p}>
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
  </Base>
);

export const IconFileText = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 2.5H6.5A2 2 0 0 0 4.5 4.5v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8l-5.5-5.5Z" />
    <path d="M14 2.5V8h5.5" />
    <path d="M8.5 13h7M8.5 16.5h7M8.5 9.5h2" />
  </Base>
);

export const IconRoute = (p: IconProps) => (
  <Base {...p}>
    <circle cx="6" cy="19" r="2.4" />
    <circle cx="18" cy="5" r="2.4" />
    <path d="M8.4 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.6" />
  </Base>
);

export const IconUsers = (p: IconProps) => (
  <Base {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </Base>
);

/** ВКонтакте — фирменный знак */
export const IconVk = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12.7 17.7c-5.1 0-8.3-3.5-8.4-9.3h2.6c.1 4.3 2 6.1 3.5 6.5V8.4h2.5v3.8c1.5-.2 3-1.8 3.5-3.8h2.5a7.6 7.6 0 0 1-3.2 4.7 7.9 7.9 0 0 1 3.8 4.6h-2.7a4.7 4.7 0 0 0-3.9-3.6v3.6h-.2Z" />
  </svg>
);

/** Telegram — фирменный знак */
export const IconTelegram = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M21.6 4.3 2.9 11.2c-.9.3-.9 1.5.1 1.8l4.5 1.4 1.7 5.3c.3.9 1.4 1 2 .3l2.5-2.7 4.6 3.4c.7.5 1.7.1 1.9-.7l3-14.2c.2-1-.7-1.8-1.6-1.5ZM8.6 14l9.4-5.9c.3-.2.6.2.4.4l-7.6 7-.3 3-1.9-4.5Z" />
  </svg>
);
