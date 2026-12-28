import type { ComponentProps } from 'react'
import { Link } from 'react-router'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-center font-display text-lg font-bold leading-tight transition duration-200 active:scale-[0.97]'
const styles = {
  primary: 'bg-pink text-white hover:bg-pink-deep',
  secondary: 'bg-white text-ink ring-2 ring-inset ring-ink hover:bg-ink hover:text-white',
}

interface Variant { variant?: keyof typeof styles }

export const buttonClass = (variant: keyof typeof styles = 'primary', extra = '') => `${base} ${styles[variant]} ${extra}`

export const Button = ({ variant, className, type = 'button', ...props }: ComponentProps<'button'> & Variant) => (
  <button type={type} className={buttonClass(variant, className)} {...props} />
)
export const ButtonLink = ({ variant, className, ...props }: ComponentProps<typeof Link> & Variant) => (
  <Link className={buttonClass(variant, className as string)} {...props} />
)
/** External link or file. */
export const ButtonAnchor = ({ variant, className, ...props }: ComponentProps<'a'> & Variant) => (
  <a className={buttonClass(variant, className)} {...props} />
)
