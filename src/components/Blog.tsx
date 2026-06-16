import { Section, Reveal } from './Section'
import { BoxedArrow } from './icons'
import { POSTS } from '../data'

export function Blog() {
  return (
    <Section id="blog" tone="cream">
      <div className="shell-pad py-28 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow text-ink">Blog</p>
            <h2 className="mt-5 font-display font-bold leading-[0.9] tracking-[-0.02em] text-ink text-[clamp(2.6rem,5.8vw,4.8rem)]">
              Inside the
              <br />
              Damas Journal
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <a href="#blog" className="group inline-flex items-center gap-3 text-lg font-semibold text-ink">
              See All Posts
              <BoxedArrow className="h-9 w-9 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {POSTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 110}>
              <article className="group cursor-pointer">
                <div className="overflow-hidden rounded-card border border-black/5 shadow-card">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-[5/4] w-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="mt-5 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-muted">
                  {post.category}
                  <span className="inline-block h-1 w-1 rounded-full bg-gold" />
                  <span className="font-medium tracking-normal">{post.read}</span>
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-ink-soft">
                  {post.title}
                </h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
