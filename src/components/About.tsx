import { Section, Reveal } from './Section'
import { ScribbleSparkle } from './scribbles'

export function About() {
  return (
    <Section id="about" tone="ink">
      <div className="shell-pad grid items-center gap-12 py-28 md:py-32 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow text-gold">About Us</p>
          <h2 className="mt-5 font-display font-bold leading-[0.92] tracking-[-0.02em] text-white text-[clamp(2.6rem,5.4vw,4.6rem)]">
            Ideas Crafted
            <br />
            Into Impact
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-on-dark">
            Damas Creative is a collective of designers, strategists, and
            storytellers who turn bold ideas into meaningful brand expressions.
            We partner with ambitious companies to shape identities, build
            trust, and create visual narratives that leave a lasting impression.
          </p>
        </Reveal>

        <Reveal delay={120} className="relative">
          <ScribbleSparkle className="absolute -right-1 -top-8 z-20 h-20 w-20 md:-right-4 md:-top-10" />
          <figure className="relative overflow-hidden rounded-[30px] border border-white/10 shadow-card [transform:rotate(2.5deg)]">
            <img
              src="/images/about.webp"
              alt="People moving through a glowing orange-lit installation"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </figure>
        </Reveal>
      </div>
    </Section>
  )
}
