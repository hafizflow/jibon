import manifest from '../content/images.gen.json'

interface Props {
  name: string
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}

type Entry = { width: number; height: number; widths: number[] }
const images = manifest as Record<string, Entry>

/** Responsive image from public/images. Width and height are always set, so nothing jumps while loading. */
export function Picture({ name, alt, sizes, className, priority = false }: Props) {
  const entry = images[name]
  if (!entry) throw new Error(`Image "${name}" is missing. Add it to assets-src/ and run "npm run images".`)
  const src = (w: number) => `/images/${name}-${w}.webp`
  return (
    <img
      src={src(entry.widths.at(-1)!)}
      srcSet={entry.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={entry.width}
      height={entry.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={className}
    />
  )
}
