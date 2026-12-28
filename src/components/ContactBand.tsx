import { site } from '../content/site'
import { ButtonAnchor, ButtonLink } from './Button'

export function ContactBand() {
  return (
    <section className="bg-ink py-20 text-white md:py-28">
      <div className="wrap">
        <h2 className="max-w-[16ch] text-5xl md:text-7xl">Got something to sell? Let’s design it.</h2>
        <p className="mt-5 max-w-[50ch] text-xl text-white/80">{site.availability}. Send a few lines about the project.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/contact">Start a project</ButtonLink>
          <ButtonAnchor variant="secondary" href={site.whatsapp} className="ring-white!">Message on WhatsApp</ButtonAnchor>
        </div>
      </div>
    </section>
  )
}
