import { site } from '../content/site'

const links = [
  { label: 'Behance', href: site.behance },
  { label: 'Facebook', href: site.facebook },
  { label: 'WhatsApp', href: site.whatsapp },
  { label: 'Email', href: `mailto:${site.email}` },
]

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap flex flex-col gap-4 border-t border-white/20 py-8 md:flex-row md:items-center md:justify-between">
        <p>{site.name}, {site.role.toLowerCase()} in {site.location}</p>
        <ul className="-ml-2 flex flex-wrap gap-x-4 md:-mr-2 md:ml-0">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="flex min-h-11 items-center px-2 font-bold underline-offset-4 hover:underline">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
