import { ArrowRight, MessageCircle } from 'lucide-react'
import { site } from '@/lib/site'

const metrics = [
  { value: '18,000+', label: 'Egyptian Prospects' },
  { value: '200+', label: 'Qualified Meetings/Yr' },
  { value: '45%', label: 'Pipeline Growth' },
  { value: '30 Days', label: 'To First Results' },
]

export function Hero() {
  return (
    <section id="top" className="hero-mesh relative overflow-hidden text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-40 text-center md:pb-28 md:pt-48">
        <span className="animate-in fade-in slide-in-from-bottom-2 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium backdrop-blur duration-700">
          <span className="size-2 rounded-full bg-coral" aria-hidden="true" />
          Omnichannel outbound for the Egyptian B2B market
        </span>

        <h1 className="animate-in fade-in slide-in-from-bottom-4 mt-8 max-w-5xl text-balance text-5xl font-extrabold leading-[1.05] tracking-tight delay-100 duration-700 fill-mode-both md:text-7xl">
          Double Your B2B Sales Pipeline in Egypt
        </h1>

        <p className="animate-in fade-in slide-in-from-bottom-4 mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/85 delay-200 duration-700 fill-mode-both md:text-xl">
          We deliver 100–400+ qualified B2B appointments a year with Egyptian decision-makers through tailored omnichannel
          outbound strategies.
        </p>

        <div className="animate-in fade-in slide-in-from-bottom-4 mt-10 flex w-full flex-col items-center justify-center gap-3 delay-300 duration-700 fill-mode-both sm:w-auto sm:flex-row">
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-slate-deep/20 transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Get a Free Quote
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/60 bg-primary-foreground/10 px-7 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20 sm:w-auto"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        <dl className="animate-in fade-in slide-in-from-bottom-4 mt-16 grid w-full max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 backdrop-blur delay-500 duration-700 fill-mode-both md:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`flex flex-col items-center gap-1 px-4 py-6 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} border-primary-foreground/15 md:border-r md:last:border-r-0`}
            >
              <dt className="order-2 text-sm text-primary-foreground/80">{m.label}</dt>
              <dd className="order-1 font-[family-name:var(--font-heading)] text-3xl font-extrabold md:text-4xl">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
