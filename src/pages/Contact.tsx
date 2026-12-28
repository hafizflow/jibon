import { useState, type FormEvent } from 'react'
import { Button } from '../components/Button'
import { enquiryTypes } from '../content/pages'
import { site } from '../content/site'

type Errors = Partial<Record<'name' | 'message', string>>
const field = 'mt-1.5 block w-full rounded-xl border-2 border-[#8d7da0] bg-white px-4 py-3 text-ink transition hover:border-ink focus:border-ink aria-invalid:border-pink'

const details = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'WhatsApp', value: site.phone, href: site.whatsapp },
  { label: 'Facebook', value: 'jibon.236', href: site.facebook },
  { label: 'Behance', value: 'jibon_ahmed', href: site.behance },
]

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const found: Errors = {}
    if (!get('name')) found.name = 'Enter your name.'
    if (!get('message')) found.message = 'Write a few words about the project.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setOpened(false)
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    // No server: this hands the message to the visitor's own email app.
    const subject = `${get('type')}: ${get('name')}`
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${get('message')}\n\n${get('name')}`)}`
    setOpened(true)
  }

  return (
    <section className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <h1 className="text-6xl md:text-8xl">Let’s talk</h1>
        <p className="mt-5 max-w-[44ch] text-xl text-soft">{site.availability}. Tell me what you sell and where the design will be used.</p>
        <dl className="mt-10 border-t border-line">
          {details.map((d) => (
            <div key={d.label} className="grid grid-cols-[7rem_1fr] items-center border-b border-line py-2">
              <dt className="text-soft">{d.label}</dt>
              <dd><a href={d.href} className="flex min-h-11 items-center font-bold break-all underline-offset-4 hover:text-pink hover:underline">{d.value}</a></dd>
            </div>
          ))}
        </dl>
      </div>

      <form noValidate onSubmit={onSubmit} className="space-y-6 self-start bg-white p-6 ring-1 ring-line md:p-10">
        <div>
          <label htmlFor="name" className="font-bold">Your name</label>
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={field} />
          {errors.name && <p id="name-error" className="mt-1.5 font-bold text-pink">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="type" className="font-bold">What do you need?</label>
          <select id="type" name="type" className={field}>
            {enquiryTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="font-bold">Your message</label>
          <textarea id="message" name="message" rows={6} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={field} />
          {errors.message && <p id="message-error" className="mt-1.5 font-bold text-pink">{errors.message}</p>}
        </div>
        <Button type="submit" className="w-full">Open in email</Button>
        <p role="status" className="text-soft">
          {opened
            ? `Your email app should now be open with the message ready to send. If it is not, write to ${site.email}.`
            : 'This opens your email app with the message filled in.'}
        </p>
      </form>
    </section>
  )
}
