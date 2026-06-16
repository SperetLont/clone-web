import { Section, Reveal } from './Section'
import { BoxedArrow } from './icons'
import { WORKS, type Work } from '../data'

function WorkRow({ work, flip }: { work: Work; flip: boolean }) {
  const text = (
    <div className={flip ? 'lg:order-2 lg:pl-6' : 'lg:order-1'}>
      <p className="flex items-center gap-2 text-sm font-medium text-white/85">
        {work.date}
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="tracking-[0.14em] text-white/70">{work.category}</span>
      </p>
      <h3 className="mt-4 font-cond leading-[0.9] text-white text-[clamp(2.2rem,4.4vw,3.6rem)]">
        {work.title}
      </h3>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-on-dark">
        {work.blurb}
      </p>
      <a
        href="#contact"
        className="group mt-8 inline-flex items-center gap-3 text-lg font-semibold text-white"
      >
        See Project
        <BoxedArrow className="h-9 w-9 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  )

  const thumbs = (
    <div className="flex shrink-0 flex-col gap-3">
      {work.thumbs.map((t, i) => (
        <div
          key={t}
          className="h-[72px] w-[72px] overflow-hidden rounded-2xl border border-white/15 sm:h-[88px] sm:w-[88px]"
        >
          <img src={t} alt={`${work.title} detail ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
        </div>
      ))}
    </div>
  )

  const bigImage = (
    <div className="min-w-0 flex-1 overflow-hidden rounded-[28px] border border-white/12 shadow-card">
      <img
        src={work.main}
        alt={work.title}
        className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out hover:scale-[1.04]"
        loading="lazy"
      />
    </div>
  )

  const media = (
    <div className={`flex items-end gap-3 ${flip ? 'lg:order-1' : 'lg:order-2'}`}>
      {flip ? (
        <>
          {bigImage}
          {thumbs}
        </>
      ) : (
        <>
          {thumbs}
          {bigImage}
        </>
      )}
    </div>
  )

  return (
    <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      {text}
      {media}
    </Reveal>
  )
}

export function Works() {
  return (
    <Section id="works" tone="ink">
      <div className="shell-pad py-28 md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow text-gold">Selected Works</p>
          <h2 className="mt-4 font-cond leading-[0.9] text-white text-[clamp(2.8rem,6.6vw,5.6rem)]">
            Our Brightest creations
          </h2>
        </Reveal>

        <div className="mt-20 flex flex-col gap-24">
          {WORKS.map((w, i) => (
            <WorkRow key={w.title} work={w} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </Section>
  )
}
