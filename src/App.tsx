import { LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { getMeta } from './lib/seo'

const Home = lazy(() => import('./pages/Home'))
const Work = lazy(() => import('./pages/Work'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))
const About = lazy(() => import('./pages/About'))
const Freebies = lazy(() => import('./pages/Freebies'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const loadFeatures = () => import('./lib/motion-features').then((r) => r.default)

export function App() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const firstPath = useRef<string | null>(pathname)

  // On each new page: update the title, move focus to the content, start at the top.
  // Going back keeps the browser's own scroll position.
  useEffect(() => {
    if (firstPath.current === pathname) return
    firstPath.current = null
    const { title, description } = getMeta(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    main.current?.focus({ preventScroll: true })
    if (navigation !== 'POP') scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, navigation])

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-xl bg-ink px-4 py-2 font-bold text-white focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" ref={main} tabIndex={-1} key={pathname} className={navigation === 'POP' ? '' : 'page-enter'}>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/:slug" element={<ProjectPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/freebies" element={<Freebies />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
