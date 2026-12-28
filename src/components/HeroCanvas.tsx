import * as m from 'motion/react-m'
import { useRef, useState } from 'react'
import { useDesktopPointer } from '../lib/useHydrated'
import { Picture } from './Picture'

/** The pieces on the hero canvas. Positions are percentages of the canvas. */
const pieces = [
  { image: 'panjabi', name: 'Panjabi posts', left: '3%', top: '7%', width: '52%', rotate: -5 },
  { image: 'semai', name: 'Semai box', left: '50%', top: '0%', width: '46%', rotate: 4 },
  { image: 'butterfly', name: 'Butterfly logo', left: '0%', top: '55%', width: '45%', rotate: 3 },
  { image: 'chips', name: 'Chips pouch', left: '38%', top: '43%', width: '60%', rotate: -2 },
]
const LAST = pieces.length - 1

export function HeroCanvas() {
  const area = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState(LAST)
  const [order, setOrder] = useState(pieces.map((_, i) => i))
  const canDrag = useDesktopPointer()

  const select = (i: number) => {
    setSelected(i)
    setOrder((o) => [...o.filter((x) => x !== i), i])
  }

  return (
    <div ref={area} className="relative aspect-[10/9] w-full">
      {pieces.map((p, i) => (
        <m.div
          key={p.image}
          className={`absolute touch-pan-y select-none ${canDrag ? 'cursor-grab active:cursor-grabbing' : ''}`}
          style={{ left: p.left, top: p.top, width: p.width, zIndex: order.indexOf(i) }}
          initial={{ x: i % 2 ? 90 : -60, y: 70, rotate: p.rotate * 3 }}
          animate={{ x: 0, y: 0, rotate: p.rotate }}
          transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.09 }}
          drag={canDrag}
          dragConstraints={area}
          dragElastic={0.12}
          dragMomentum={false}
          whileDrag={{ scale: 1.03 }}
          onPointerDown={() => select(i)}
        >
          <Picture name={p.image} alt={p.name} priority sizes="(min-width: 1024px) 380px, 58vw" className="h-auto w-full shadow-[0_14px_30px_-12px_rgb(43_13_74/0.45)]" />
          {selected === i && (
            <>
              <span className="handles" />
              <span className="absolute -bottom-10 right-0 bg-pink px-2 py-0.5 text-sm font-bold whitespace-nowrap text-white">{p.name}</span>
            </>
          )}
        </m.div>
      ))}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[80%] left-[72%] sm:left-[84%] z-10"
        initial={{ x: 120, y: 150 }}
        animate={{ x: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.35 }}
      >
        <svg viewBox="0 0 24 24" className="size-8 drop-shadow"><path d="M4 2l16 9.5-7.2 1.6L9 20z" fill="#2b0d4a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
        <span className="ml-5 block rounded-lg rounded-tl-none bg-ink px-2.5 py-1 text-sm font-bold text-white">Jibon</span>
      </m.div>
    </div>
  )
}
