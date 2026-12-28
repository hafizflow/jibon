import { useState } from 'react'
import { tips } from '../content/pages'
import { Button } from './Button'
import { CloseButton, Dialog } from './Dialog'

export function TipButton() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const next = () => setIndex((i) => (i + 1 + Math.floor(Math.random() * (tips.length - 1))) % tips.length)
  return (
    <>
      <Button variant="secondary" onClick={() => { next(); setOpen(true) }}>Pull a design tip</Button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Design tip" className="w-[min(92vw,30rem)]">
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between">
            <p className="font-bold text-pink">Design tip</p>
            <CloseButton onClick={() => setOpen(false)} />
          </div>
          <p aria-live="polite" className="mt-4 flex min-h-36 items-center font-display text-3xl leading-tight font-bold text-balance">{tips[index]}</p>
          <Button className="mt-6 w-full" onClick={next}>Pull another</Button>
        </div>
      </Dialog>
    </>
  )
}
