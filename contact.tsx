import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { site } from '@/lib/site'
import { QuoteForm } from './quote-form'

const details = [
  { icon: MapPin, label: 'Target Market', value: site.market, href: undefined },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: 'Phone', value: `${site.phoneDisplay} (${site.phoneLocal})`, href: site.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us instantly', href: site.whatsappHref },
]

export function Contact() {
  return (
    <section id="contact" className="hero-mesh py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6 text-primary-foreground">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
            Get a quote / Book a call
          </span>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight md:text-5xl">
            Ready to fill your calendar with Egyptian decision-makers?
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground/85">
            Tell us your goals and we will reply within one business day with a tailored outbound plan and quote.
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {details.map((d) => {
              const inner = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15">
                    <d.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-primary-foreground/70">{d.label}</span>
                    <span className="font-semibold">{d.value}</span>
                  </span>
                </>
              )
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      target={d.href.startsWith('http') ? '_blank' : undefined}
                      rel={d.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 backdrop-blur transition-colors hover:bg-primary-foreground/20"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 backdrop-blur">
                      {inner}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <QuoteForm />
      </div>
    </section>
  )
}
