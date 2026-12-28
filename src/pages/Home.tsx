import { Link } from 'react-router'
import { Artboard } from '../components/Artboard'
import { ButtonLink } from '../components/Button'
import { ContactBand } from '../components/ContactBand'
import { HeroCanvas } from '../components/HeroCanvas'
import { Picture } from '../components/Picture'
import { TipButton } from '../components/TipButton'
import { categories, featured, projects, type CategoryId } from '../content/projects'
import { site } from '../content/site'

export default function Home() {
  return (
    <>
      <section className="dots overflow-hidden border-b border-line">
        <div className="wrap grid items-center gap-x-10 gap-y-12 pt-12 pb-20 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1fr_1.12fr] lg:py-12">
          <div className="bg-paper">
            <h1 className="text-[clamp(3.1rem,6.3vw,5.75rem)]">Design that speaks for your brand</h1>
            <p className="mt-6 max-w-[42ch] text-xl text-soft">
              I’m Jibon Ahmed, a graphic designer in Dhaka. I make social posts, packaging and logos in Bangla and English.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/work">See the work</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">Start a project</ButtonLink>
            </div>
          </div>
          <HeroCanvas />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="text-5xl md:text-6xl">Selected work</h2>
          <div className="mt-12 grid gap-x-12 gap-y-16 md:grid-cols-2 md:pb-24">
            {featured.map((p, i) => (
              <div key={p.slug} className={i % 2 ? 'md:translate-y-24' : ''}>
                <Artboard project={p} reveal sizes="(min-width: 768px) 46vw, 92vw" />
              </div>
            ))}
          </div>
          <ButtonLink to="/work" variant="secondary" className="mt-14">See all {projects.length} projects</ButtonLink>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-28">
        <div className="wrap">
          <h2 className="text-5xl md:text-6xl">What I make</h2>
          <ul className="mt-10 border-t border-line">
            {(Object.keys(categories) as CategoryId[]).map((id) => {
              const c = categories[id]
              return (
                <li key={id} className="border-b border-line">
                  <Link to={`/work?type=${id}`} className="group relative isolate grid gap-1 py-6 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-8">
                    <span className="absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 transition-transform duration-300 ease-out-soft group-hover:scale-x-100 group-focus-visible:scale-x-100" style={{ background: c.tint }} />
                    <span className="font-display text-4xl leading-none font-bold md:text-5xl">{c.label}</span>
                    <span className="text-soft group-hover:text-ink">{c.blurb}</span>
                    <span className="font-bold text-pink group-hover:text-ink">View</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="relative w-56 md:w-69">
            <Picture name="avatar" alt="Portrait of Jibon Ahmed" sizes="276px" className="w-full" />
            <span className="handles" />
          </div>
          <div>
            <h2 className="text-5xl md:text-6xl">Bangla type comes first</h2>
            <p className="mt-5 max-w-[52ch] text-xl text-soft">
              Most packs and posts here are read in Bangla, so that is where I start. {site.availability}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/about">More about me</ButtonLink>
              <TipButton />
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
