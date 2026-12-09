import { Quote } from 'lucide-react'
import { SectionHeading } from './section-heading'

const cases = [
  {
    industry: 'Software / SaaS',
    client: 'Cairo-based HR SaaS platform',
    stats: [
      { value: '64', label: 'meetings in 6 months' },
      { value: '3.2x', label: 'pipeline value' },
    ],
    summary: 'Reached HR directors at 1,200 mid-size Egyptian companies via email and LinkedIn.',
  },
  {
    industry: 'Manufacturing',
    client: 'Industrial packaging manufacturer, 10th of Ramadan City',
    stats: [
      { value: '41', label: 'procurement meetings' },
      { value: 'EGP 18M', label: 'in new contracts' },
    ],
    summary: 'Cold calling and WhatsApp follow-ups to FMCG procurement heads.',
  },
  {
    industry: 'Logistics',
    client: 'Freight forwarding company, Alexandria',
    stats: [
      { value: '52%', label: 'reply rate on calls' },
      { value: '27', label: 'new shipper accounts' },
    ],
    summary: 'Targeted importers and exporters around Alexandria and Port Said.',
  },
  {
    industry: 'Financial Services',
    client: 'Corporate payments fintech',
    stats: [
      { value: '88', label: 'CFO-level meetings' },
      { value: '45%', label: 'pipeline growth' },
    ],
    summary: 'Executive LinkedIn outreach to CFOs and finance managers across Greater Cairo.',
  },
  {
    industry: 'Construction',
    client: 'Building materials supplier, New Capital',
    stats: [
      { value: '36', label: 'developer meetings' },
      { value: '21 days', label: 'to first booked call' },
    ],
    summary: 'Engaged real-estate developers and contractors on New Administrative Capital projects.',
  },
]

const testimonials = [
  {
    quote:
      'BridgeX filled our sales calendar in the first month. The meetings were with real decision-makers, not junior staff collecting brochures.',
    name: 'Ahmed Mansour',
    role: 'Head of Sales, SaaS company — Cairo',
  },
  {
    quote:
      'We tried two agencies before. BridgeX was the first team that understood how Egyptian procurement actually works.',
    name: 'Mariam El-Sayed',
    role: 'Commercial Director, Manufacturing — 6th of October',
  },
  {
    quote:
      'Transparent weekly reports, native callers, and a pipeline that grew 45% in two quarters. Our team just shows up and closes.',
    name: 'Karim Hassan',
    role: 'CEO, Logistics — Alexandria',
  },
]

export function Results() {
  return (
    <section id="results" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Results"
          title="Case studies from Egyptian B2B companies"
          description="Representative outcomes from campaigns across five core Egyptian industries."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {cases.map((c, i) => (
            <article
              key={c.industry}
              className={`flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-sm ${
                i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div className="flex flex-col gap-2">
                <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-foreground">
                  {c.industry}
                </span>
                <h3 className="text-lg font-bold text-foreground">{c.client}</h3>
              </div>
              <dl className="grid grid-cols-2 gap-4">
                {c.stats.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1">
                    <dt className="order-2 text-sm text-muted-foreground">{s.label}</dt>
                    <dd className="order-1 font-[family-name:var(--font-heading)] text-3xl font-extrabold text-coral">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-auto leading-relaxed text-muted-foreground">{c.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col gap-6 rounded-2xl bg-secondary p-8">
              <Quote className="size-8 text-sky" aria-hidden="true" />
              <blockquote className="text-pretty text-lg leading-relaxed text-foreground">{t.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-full bg-slate-deep text-sm font-bold text-primary-foreground"
                >
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold text-foreground">{t.name}</span>
                  <span className="text-sm text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
