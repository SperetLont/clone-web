import { Section, Reveal } from './Section'
import { BoxedArrow } from './icons'
import { ScribbleSwoosh } from './scribbles'
import { TESTIMONIAL as T } from '../data'

export function Testimonials() {
  return (
    <Section id="testimonials" tone="cream">
      <div className="shell-pad py-28 md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow text-ink">Testimonials</p>
          <h2 className="mt-4 font-display font-bold leading-[0.92] tracking-[-0.02em] text-ink text-[clamp(2.8rem,6.2vw,5.2rem)]">
            What Our Clients Say
          </h2>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="font-script text-3xl text-ink">{T.brand}</p>
            <blockquote className="mt-8 max-w-xl text-2xl font-medium leading-snug text-ink md:text-[1.7rem]">
              &ldquo;{T.quote}&rdquo;
            </blockquote>
            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 text-lg font-semibold text-ink"
            >
              Start a Project
              <BoxedArrow className="h-9 w-9 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>

          <Reveal delay={120} className="relative">
            <ScribbleSwoosh className="absolute -top-12 left-4 z-20 h-24 w-40 md:left-2" />
            <figure className="relative overflow-hidden rounded-[28px] border border-black/5 shadow-card [transform:rotate(-2deg)]">
              <img
                src={T.image}
                alt={`${T.name}, ${T.role}`}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0" />
              <figcaption className="absolute bottom-5 left-6 text-white">
                <p className="text-lg font-semibold leading-tight">{T.name}</p>
                <p className="text-sm text-white/80">{T.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
