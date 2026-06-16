import { useState } from 'react'
import { Section, Reveal } from './Section'
import { PRICING } from '../data'

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="m20 6-11 11-5-5" />
    </svg>
  )
}

export function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <Section id="pricing" tone="ink">
      <div className="shell-pad py-28 md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow text-gold">Pricing</p>
          <h2 className="mx-auto mt-4 max-w-4xl font-cond leading-[0.88] text-white text-[clamp(3rem,8vw,6.4rem)]">
            Affordable Plans For Everyone.
          </h2>
        </Reveal>

        {/* Toggle */}
        <Reveal className="mt-12 flex items-center justify-center gap-4">
          <span className={`text-lg font-medium transition-colors ${yearly ? 'text-white/55' : 'text-white'}`}>
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly pricing"
            onClick={() => setYearly((v) => !v)}
            className="relative h-8 w-16 rounded-pill bg-white/15 ring-1 ring-white/25 transition-colors"
          >
            <span
              className={`absolute top-1 h-6 w-6 rounded-full bg-gold transition-all duration-300 ${
                yearly ? 'left-9' : 'left-1'
              }`}
            />
          </button>
          <span className={`text-lg font-medium transition-colors ${yearly ? 'text-white' : 'text-white/55'}`}>
            Yearly
          </span>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PRICING.monthly.map((plan, i) => {
            const price = yearly ? Math.round(plan.price * 0.8) : plan.price
            return (
              <Reveal key={plan.name} delay={i * 110}>
                <article className="flex h-full flex-col rounded-[28px] bg-cream p-8 text-ink shadow-card">
                  <h3 className="text-2xl font-semibold">{plan.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{plan.blurb}</p>

                  <div className="mt-7 flex items-end gap-1">
                    <span className="font-cond leading-none text-ink text-[clamp(3rem,5vw,4.2rem)]">
                      ${price}
                    </span>
                    <span className="mb-2 text-sm text-muted">/month</span>
                  </div>

                  <ul className="mt-7 flex flex-col gap-3 border-t border-ink/10 pt-7">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] text-ink/85">
                        <Check />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-8 inline-flex items-center justify-center rounded-pill bg-ink px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-soft"
                  >
                    Get Started
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
