import { ButtonAnchor } from '../components/Button'
import { ContactBand } from '../components/ContactBand'
import { freebies } from '../content/pages'

export default function Freebies() {
  return (
    <>
      <section className="wrap py-14 md:py-20">
        <h1 className="text-6xl md:text-8xl">Freebies</h1>
        <p className="mt-5 max-w-[52ch] text-xl text-soft">Starter templates as SVG files. Open them in Illustrator, Figma or Inkscape and build on top.</p>
        <ul className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {freebies.map((f) => (
            <li key={f.file} className="flex flex-col">
              <div className="dots grid h-80 place-items-center bg-white p-6 ring-1 ring-line">
                <img src={f.file} alt={`Preview of ${f.title}`} width={f.width} height={f.height} loading="lazy" className="h-auto max-h-68 w-auto max-w-full ring-1 ring-line" />
              </div>
              <h2 className="mt-5 text-3xl">{f.title}</h2>
              <p className="mt-1 text-soft">{f.text} {f.size} px.</p>
              <ButtonAnchor href={f.file} download className="mt-5 self-start" aria-label={`Download ${f.title}`}>Download SVG</ButtonAnchor>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand />
    </>
  )
}
