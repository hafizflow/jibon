import * as m from 'motion/react-m'
import { Link } from 'react-router'
import type { Project } from '../content/projects'
import { Picture } from './Picture'
import { Tag } from './Tag'

interface Props { project: Project; sizes: string; /** Start as a line drawing and colour in when reached. */ reveal?: boolean; /** Load the image at once (first on the page). */ priority?: boolean; heading?: 'h2' | 'h3' }

export function Artboard({ project, sizes, reveal = false, priority = false, heading: Heading = 'h3' }: Props) {
  return (
    <article className="group relative">
      <div className="relative">
        <div className="relative overflow-hidden bg-white ring-1 ring-line">
          <Picture name={project.cover} alt={project.coverAlt} priority={priority} sizes={sizes} className="h-auto w-full" />
          {reveal && (
            <m.img
              src={`/images/${project.cover}-outline.webp`}
              alt=""
              loading="lazy"
              width={808}
              height={632}
              className="outline-layer pointer-events-none absolute inset-0 size-full"
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.9, delay: 0.25, ease: 'easeInOut' }}
            />
          )}
        </div>
        <span className="handles opacity-0 transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100" />
      </div>
      <div className="mt-5"><Tag category={project.category} /></div>
      <Heading className="mt-2 text-2xl md:text-3xl">
        <Link to={`/work/${project.slug}`} className="outline-none after:absolute after:inset-0">{project.title}</Link>
      </Heading>
      <p className="mt-1 max-w-[46ch] text-soft">{project.summary}</p>
    </article>
  )
}
