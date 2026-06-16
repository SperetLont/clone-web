import { Section, Reveal } from './Section'
import { ArrowUpRight, Instagram, YouTube, Linkedin, Twitter } from './icons'

const SOCIALS = [
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: YouTube, label: 'YouTube', href: '#' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
]

export function Footer() {
  return (
    <Section id="contact" tone="cream">
      <div className="shell-pad pb-12 pt-28 md:pt-32">
        {/* CTA */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="font-display font-bold uppercase leading-[0.86] tracking-[-0.02em] text-ink text-[clamp(2.8rem,7vw,6rem)]">
              Let&rsquo;s create{' '}
              <span className="inline-flex items-center gap-3">
                together
                <a
                  href="mailto:hello@damas.studio"
                  aria-label="Start a conversation"
                  className="group inline-flex h-12 w-12 items-center justify-center rounded-[14px] border-2 border-ink transition-colors hover:bg-ink hover:text-cream md:h-16 md:w-16"
                >
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:h-8 md:w-8" />
                </a>
              </span>
            </h2>
          </Reveal>

          <Reveal delay={120} className="relative hidden h-[300px] lg:block">
            <figure className="absolute right-24 top-2 w-[62%] -rotate-6 overflow-hidden rounded-[26px] border border-black/10 bg-cream-card shadow-card">
              <img src="/images/contact-2.webp" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </figure>
            <figure className="absolute right-12 top-6 w-[64%] -rotate-3 overflow-hidden rounded-[26px] border border-black/10 bg-cream-card shadow-card">
              <img src="/images/contact-1.webp" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </figure>
            <figure className="absolute right-0 top-10 z-10 w-[66%] rotate-1 overflow-hidden rounded-[26px] border border-white/70 bg-cream-card shadow-card">
              <img
                src="/images/contact-3.webp"
                alt="Person walking through a corridor streaked with light"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>

        {/* Footer body */}
        <div className="mt-28 grid gap-12 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="text-lg font-semibold text-ink">Visit Us</h3>
            <p className="mt-4 max-w-[16rem] text-[15px] leading-relaxed text-muted">
              7814 Harrison Blvd. Wilmington, 19804 United States
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-ink">Contact Us</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              <a href="mailto:hello@damas.studio" className="block transition-colors hover:text-ink">
                hello@damas.studio
              </a>
              <a href="tel:+12345678910" className="mt-3 block transition-colors hover:text-ink">
                +1 (234) 567-8910
              </a>
            </p>
          </div>
          <div className="flex items-start md:justify-end">
            <div className="flex gap-3">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-ink/10" />

        <div className="flex flex-col gap-4 py-7 text-[14px] text-muted md:flex-row md:items-center md:justify-between">
          <p>© 2025 Damas — All rights reserved</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <a href="#" className="transition-colors hover:text-ink">Terms &amp; Conditions</a>
            <span className="text-ink/30">•</span>
            <a href="#" className="transition-colors hover:text-ink">Privacy Policy</a>
            <span className="text-ink/30">•</span>
            <a href="#" className="transition-colors hover:text-ink">Refund Policy</a>
          </div>
        </div>
      </div>
    </Section>
  )
}
