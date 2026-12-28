import { ButtonLink } from '../components/Button'

export default function NotFound() {
  return (
    <section className="dots">
      <div className="wrap grid min-h-[70vh] content-center justify-items-start gap-6 py-20">
        <h1 className="max-w-[14ch] text-6xl md:text-8xl">This artboard is empty</h1>
        <p className="bg-paper text-xl text-soft">The page moved or never existed.</p>
        <ButtonLink to="/work">See the work</ButtonLink>
      </div>
    </section>
  )
}
