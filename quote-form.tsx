'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

const goals = ['5–10 meetings / month', '10–20 meetings / month', '20–35 meetings / month', '35+ meetings / month']

const inputClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-sky focus:outline-none focus:ring-2 focus:ring-ring/40'

export function QuoteForm() {
  const [sentLink, setSentLink] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = [
      'Hello BridgeX B2B, I would like a quote.',
      `Name: ${data.get('name')}`,
      `Company: ${data.get('company')}`,
      `Work email: ${data.get('email')}`,
      `Phone/WhatsApp: ${data.get('phone')}`,
      `Monthly meeting goal: ${data.get('goal')}`,
    ].join('\n')
    const link = whatsappLink(message)
    setSentLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  if (sentLink) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-card p-10 text-center shadow-2xl" role="status">
        <CheckCircle2 className="size-12 text-sky" aria-hidden="true" />
        <h3 className="text-2xl font-extrabold text-foreground">Thanks! Your request is ready.</h3>
        <p className="leading-relaxed text-muted-foreground">
          We opened WhatsApp with your details pre-filled. Just press send and our team will reply within one business
          day.
        </p>
        <a
          href={sentLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={() => setSentLink(null)}
          className="text-sm font-medium text-muted-foreground underline"
        >
          Edit my details
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-3xl bg-card p-8 shadow-2xl md:p-10">
      <h3 className="text-2xl font-extrabold text-foreground">Get your free quote</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
          Full name
          <input name="name" required maxLength={80} autoComplete="name" placeholder="Ahmed Mansour" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
          Company name
          <input
            name="company"
            required
            maxLength={100}
            autoComplete="organization"
            placeholder="Your company"
            className={inputClass}
          />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
        Work email
        <input
          name="email"
          type="email"
          required
          maxLength={120}
          autoComplete="email"
          placeholder="you@company.com"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
        Phone / WhatsApp
        <input
          name="phone"
          type="tel"
          required
          pattern="^\+?[0-9\s\-]{8,20}$"
          autoComplete="tel"
          placeholder="+20 10 0000 0000"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
        Monthly meeting goal
        <select name="goal" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a goal
          </option>
          {goals.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
      >
        <Send className="size-4" aria-hidden="true" />
        Get a Quote / Book a Call
      </button>
      <p className="text-center text-xs text-muted-foreground">
        Submitting opens WhatsApp with your details so our team can respond instantly.
      </p>
    </form>
  )
}
