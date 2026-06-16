import { Section, Reveal } from './Section'
import { BoxedArrow } from './icons'
import { SERVICES } from '../data'

export function Services() {
  return (
    <Section id="services" tone="cream">
      <div className="shell-pad py-28 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow text-ink">Our Services</p>
            <h2 className="mt-5 font-display font-bold leading-[0.9] tracking-[-0.02em] text-ink text-[clamp(2.6rem,5.6vw,4.8rem)]">
              How We Elevate
              <br />
              Your Brand
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 text-lg font-semibold text-ink"
            >
              Start a Project
              <BoxedArrow className="h-9 w-9 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title.join(' ')} delay={i * 110}>
              <article className="group relative overflow-hidden rounded-card shadow-card">
                <img
                  src={s.image}
                  alt={s.title.join(' ')}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/5 to-black/35" />
                <h3 className="absolute left-6 top-5 font-cond uppercase leading-[0.88] text-white text-[clamp(2rem,3vw,2.9rem)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </h3>
                <p className="absolute inset-x-6 bottom-6 translate-y-2 text-sm leading-snug text-white/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-white/90">
                  {s.blurb}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
