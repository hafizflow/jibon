import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Button, ButtonAnchor } from '../components/Button'
import { CloseButton, Dialog } from '../components/Dialog'
import { Picture } from '../components/Picture'
import { Tag } from '../components/Tag'
import { findProject, projects } from '../content/projects'
import NotFound from './NotFound'

export default function ProjectPage() {
  const project = findProject(useParams().slug)
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  if (!project) return <NotFound />

  const images = [{ image: project.cover, alt: project.coverAlt }, ...project.gallery]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!
  const step = (d: number) => setIndex((i) => (i + d + images.length) % images.length)
  const show = (i: number) => { setIndex(i); setOpen(true) }
  const current = images[index]!

  return (
    <>
      <article className="wrap grid gap-10 py-10 md:py-16 lg:grid-cols-[1fr_1.65fr] lg:gap-14">
        <div className="self-start lg:sticky lg:top-28">
          <Link to="/work" className="inline-flex min-h-11 items-center font-bold text-pink underline-offset-4 hover:underline">All work</Link>
          <h1 className="mt-3 text-5xl md:text-6xl">{project.title}</h1>
          <div className="mt-5"><Tag category={project.category} /></div>
          <p className="mt-6 max-w-[56ch] text-xl">{project.brief}</p>
          <ButtonAnchor variant="secondary" href={project.behance} className="mt-7">View on Behance</ButtonAnchor>
        </div>
        <ul className="space-y-8">
          {images.map((img, i) => (
            <li key={img.image}>
              <button type="button" onClick={() => show(i)} aria-label={`Enlarge: ${img.alt}`} className="group relative block w-full cursor-zoom-in">
                <Picture name={img.image} alt="" priority={i === 0} sizes="(min-width: 1280px) 724px, (min-width: 1024px) 57vw, 92vw" className="h-auto w-full bg-white ring-1 ring-line" />
                <span className="handles opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            </li>
          ))}
        </ul>
      </article>

      <section className="bg-ink text-white">
        <Link to={`/work/${next.slug}`} className="group wrap grid items-center gap-8 py-14 md:grid-cols-[1fr_20rem] md:py-20">
          <span>
            <span className="text-lg text-white/75">Next project</span>
            <span className="mt-1 block font-display text-4xl leading-none font-bold text-balance underline-offset-8 group-hover:underline md:text-6xl">{next.title}</span>
          </span>
          <span className="relative max-w-80"><Picture name={next.cover} alt="" sizes="320px" className="w-full" /><span className="handles opacity-0 transition-opacity group-hover:opacity-100" /></span>
        </Link>
      </section>

      <Dialog open={open} onClose={() => setOpen(false)} label={`${project.title} gallery`} className="w-[min(94vw,68rem)]">
        <div
          className="p-3 md:p-5"
          onKeyDown={(e) => {
            if (images.length < 2) return
            if (e.key === 'ArrowRight') step(1)
            if (e.key === 'ArrowLeft') step(-1)
          }}
        >
          <div className="mb-2 flex items-center justify-between gap-4 pl-2">
            <p className="font-bold" aria-live="polite">{index + 1} of {images.length}</p>
            <CloseButton onClick={() => setOpen(false)} />
          </div>
          {open && <Picture key={current.image} name={current.image} alt={current.alt} priority sizes="94vw" className="h-[62dvh] w-full object-contain" />}
          {images.length > 1 && (
            <div className="mt-3 flex justify-between gap-3">
              <Button variant="secondary" onClick={() => step(-1)}>Previous</Button>
              <Button variant="secondary" onClick={() => step(1)}>Next</Button>
            </div>
          )}
        </div>
      </Dialog>
    </>
  )
}
