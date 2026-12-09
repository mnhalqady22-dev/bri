import { Handshake, MessagesSquare, Radio, Target } from 'lucide-react'
import { SectionHeading } from './section-heading'

const steps = [
  {
    icon: Radio,
    title: 'Omnichannel Engagement',
    body: 'Coordinated touchpoints across Email, LinkedIn, Cold Calling and WhatsApp reach your ICP where they are active.',
    width: 'w-full',
  },
  {
    icon: MessagesSquare,
    title: 'Prospect Activation',
    body: 'Interested prospects are nurtured with relevant follow-ups, case studies and answers to their objections.',
    width: 'md:w-[88%]',
  },
  {
    icon: Target,
    title: 'Appointment Conversion & Qualification',
    body: 'Our SDRs qualify fit, budget and timing, then book confirmed meetings with full context in your CRM.',
    width: 'md:w-[76%]',
  },
  {
    icon: Handshake,
    title: 'Your Part — Deal Closure',
    body: 'You just attend booked meetings and sign deals. We keep the pipeline full in the background.',
    width: 'md:w-[64%]',
    you: true,
  },
]

export function Process() {
  return (
    <section id="process" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our process"
          title="How your pipeline works"
          description="A four-stage funnel that turns cold Egyptian accounts into signed contracts. We own the first three stages."
        />
        <ol className="mx-auto mt-16 flex max-w-4xl flex-col items-center gap-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`${s.width} flex w-full flex-col gap-4 rounded-2xl p-6 shadow-sm sm:flex-row sm:items-center md:p-8 ${
                s.you ? 'bg-primary text-primary-foreground' : 'border border-border bg-card text-card-foreground'
              }`}
            >
              <span
                className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
                  s.you ? 'bg-primary-foreground/20' : 'bg-accent text-sky'
                }`}
              >
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    s.you ? 'text-primary-foreground/80' : 'text-coral'
                  }`}
                >
                  Step {i + 1}
                </span>
                <h3 className="text-lg font-bold md:text-xl">{s.title}</h3>
                <p className={`leading-relaxed ${s.you ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
