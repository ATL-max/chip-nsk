import { SERVICES, type Service } from "../data";
import { SectionHeading } from "./Ticker";
import { Reveal } from "./Reveal";
import {
  IconArrowRight,
  IconCheck,
  IconCpu,
  IconDiagnostic,
  IconElectric,
} from "./Icons";

function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  if (name === "cpu") return <IconCpu className={className} />;
  if (name === "electric") return <IconElectric className={className} />;
  return <IconDiagnostic className={className} />;
}

export function Services({ onSelect }: { onSelect: (service: string) => void }) {
  return (
    <section id="services" className="section relative">
      <div className="pointer-events-none absolute right-[-12%] top-10 h-[26rem] w-[26rem] rounded-full bg-accent-600/14 blur-[130px]" aria-hidden="true" />

      <div className="container-x relative">
        <SectionHeading
          center
          eyebrow="Основные услуги"
          title={
            <>
              Полный цикл работы с <span className="text-gradient">электроникой автомобиля</span>
            </>
          }
          description="Три ключевых направления, которые закрывают любую задачу по двигателю, электронике и программному обеспечению автомобиля."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-7 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 130} className="h-full">
              <article className="card-base card-hover group flex h-full flex-col overflow-hidden p-6">
                <span
                  className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[88px] font-bold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-accent-500/[0.12]"
                  aria-hidden="true"
                >
                  {service.index}
                </span>

                <div className="relative">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-500/30 bg-gradient-to-b from-accent-500/25 to-accent-700/10 text-accent-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-500 group-hover:scale-105 group-hover:border-accent-400/50 group-hover:text-electric-300 group-hover:shadow-glow">
                    <ServiceIcon name={service.icon} className="h-7 w-7" />
                  </span>
                </div>

                <h3 className="mt-7 text-[19px] font-bold leading-snug tracking-[-0.02em] text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-slate-400">{service.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[13.5px] font-medium text-slate-300">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" strokeWidth={2.4} />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <button
                    type="button"
                    onClick={() => onSelect(service.preselect ?? service.title)}
                    className="group/btn inline-flex items-center gap-2 text-[14.5px] font-bold text-accent-300 transition-colors hover:text-electric-300"
                  >
                    {service.cta}
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-500/30 bg-accent-500/10 transition-all duration-300 group-hover/btn:border-electric-400/50 group-hover/btn:bg-electric-400/15">
                      <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                    </span>
                  </button>
                </div>

                <span className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-500/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
