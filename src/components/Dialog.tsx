import { useEffect, useRef, type ReactNode } from 'react'

interface Props { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }

/** Native dialog: the browser handles focus trapping, Escape and returning focus. */
export function Dialog({ open, onClose, label, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-auto rounded-2xl bg-white text-ink ${className}`}
    >
      {children}
    </dialog>
  )
}

export const CloseButton = ({ onClick }: { onClick: () => void }) => (
  <button type="button" onClick={onClick} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-xl transition hover:bg-ink hover:text-white">
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
  </button>
)
