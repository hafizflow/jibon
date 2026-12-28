import { ContactBand } from '../components/ContactBand'
import { Picture } from '../components/Picture'
import { about, process, tools } from '../content/pages'
import { site } from '../content/site'

export default function About() {
  return (
    <>
      <section className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto] md:gap-16 md:py-20">
        <div>
          <h1 className="text-6xl md:text-8xl">Hello, I’m Jibon</h1>
          <div className="mt-8 max-w-[58ch] space-y-5 text-xl">
            {about.bio.map((p) => <p key={p}>{p}</p>)}
            <p className="font-bold text-pink">{site.availability}.</p>
          </div>
        </div>
        <div className="relative w-60 self-start md:mt-4 md:w-69">
          <Picture name="avatar" alt="Portrait of Jibon Ahmed" priority sizes="276px" className="w-full" />
          <span className="handles" />
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-5xl md:text-6xl">Tools on my desk</h2>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {tools.map((t) => (
              <li key={t.short} className="flex items-center gap-5">
                <span aria-hidden="true" className="grid size-18 shrink-0 place-items-center rounded-xl text-3xl font-bold" style={{ background: t.bg, color: t.fg }}>{t.short}</span>
                <span><strong className="block font-display text-2xl leading-tight">{t.name}</strong><span className="text-soft">{t.use}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="text-5xl md:text-6xl">How a project runs</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title} className="border-t-4 border-ink pt-4">
              <h3 className="text-3xl"><span className="text-pink">{i + 1}.</span> {s.title}</h3>
              <p className="mt-2 text-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <ContactBand />
    </>
  )
}
