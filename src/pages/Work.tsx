import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useSearchParams } from 'react-router'
import { Artboard } from '../components/Artboard'
import { ContactBand } from '../components/ContactBand'
import { categories, projects, type CategoryId } from '../content/projects'
import { useHydrated } from '../lib/useHydrated'

export default function Work() {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const type = hydrated ? params.get('type') : null
  const active = type && Object.hasOwn(categories, type) ? (type as CategoryId) : null
  const shown = active ? projects.filter((p) => p.category === active) : projects
  const filters = [{ id: null, label: 'All' }, ...Object.entries(categories).map(([id, c]) => ({ id, label: c.label }))]

  return (
    <>
      <section className="wrap py-14 md:py-20">
        <h1 className="text-6xl md:text-8xl">Work</h1>
        <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setParams(f.id ? { type: f.id } : {}, { replace: true, preventScrollReset: true })}
              className="min-h-11 rounded-xl px-4 font-bold ring-2 ring-inset ring-line transition hover:ring-ink aria-pressed:bg-ink aria-pressed:text-white aria-pressed:ring-ink"
            >
              {f.label}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">{shown.length} projects shown</p>
        <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p, i) => (
              <m.div key={p.slug} layout="position" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                <Artboard project={p} priority={i === 0} heading="h2" sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" />
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
