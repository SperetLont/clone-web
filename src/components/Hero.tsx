import { Section, Reveal } from './Section'
import { ScribbleBolt } from './scribbles'

export function Hero() {
  return (
    <Section id="top" tone="cream" className="overflow-visible">
      <div className="shell-pad grid items-center gap-12 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-32 lg:pt-44">
        {/* Left */}
        <Reveal>
          <h1 className="font-display font-bold uppercase leading-[0.86] tracking-[-0.02em] text-ink text-[clamp(2.9rem,7.2vw,5.7rem)]">
            Bringing your vision to life.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            Where imagination, strategy, and storytelling collide to build
            unforgettable brand experiences that move people and grow
            businesses.
          </p>
          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-2 rounded-pill bg-gold px-9 py-4 text-lg font-semibold text-ink shadow-pill transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gold-dark"
          >
            Get Started!
          </a>
        </Reveal>

        {/* Right — stacked tilted cards */}
        <Reveal delay={120} className="relative">
          <div className="relative mx-auto h-[420px] w-full max-w-[560px] sm:h-[480px] lg:h-[520px]">
            <ScribbleBolt className="absolute -left-2 top-1/2 z-30 h-28 w-16 -translate-y-1/2 drop-shadow-sm lg:-left-8" />
            <figure className="absolute right-0 top-0 z-10 w-[64%] -rotate-3 overflow-hidden rounded-[28px] border border-white/70 bg-cream-card shadow-card">
              <img
                src="/images/hero-1.webp"
                alt="Abstract motion-blur portrait with a streak of color"
                className="aspect-[5/4] w-full object-cover"
                loading="eager"
              />
            </figure>
            <figure className="absolute bottom-0 right-6 z-20 w-[76%] rotate-2 overflow-hidden rounded-[30px] border border-white/70 bg-cream-card shadow-card">
              <img
                src="/images/hero-2.webp"
                alt="Motion-blur portrait of a person in a light jacket"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
            </figure>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
