import { Clock, Layers, MapPin, Trophy } from 'lucide-react'

const points = [
  {
    icon: MapPin,
    title: 'Tailored Strategies for the Egyptian B2B Market',
    body: 'Messaging, timing and channels built around how Egyptian companies buy — from Ramadan cycles to fiscal-year budgeting.',
  },
  {
    icon: Trophy,
    title: 'World-Class Local Talent',
    body: 'Native Egyptian SDRs, researchers and bilingual copywriters trained on international outbound playbooks.',
  },
  {
    icon: Clock,
    title: 'First Appointments Within 30 Days',
    body: 'Research, infrastructure and copy are ready in two weeks, so your first qualified meetings land within a month.',
  },
  {
    icon: Layers,
    title: 'Cross-Functional Approach',
    body: 'Strategy, data, deliverability, copy and SDRs working as one squad dedicated to your pipeline.',
  },
]

export function WhyUs() {
  return (
    <section className="bg-slate-deep py-24 text-primary-foreground md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <span className="text-sm font-semibold uppercase tracking-wider text-coral">Why BridgeX B2B</span>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
            What sets us apart from generic lead gen agencies
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground/75">
            We focus on one market only — Egypt. That focus means better data, sharper messaging and meetings that
            actually convert.
          </p>
          <a
            href="#contact"
            className="mt-2 inline-flex w-fit items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Book a Strategy Call
          </a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
          {points.map((p) => (
            <article
              key={p.title}
              className="flex flex-col gap-4 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-7"
            >
              <p.icon className="size-7 text-sky" aria-hidden="true" />
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="leading-relaxed text-primary-foreground/70">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
