import { Check } from 'lucide-react'
import { SectionHeading } from './section-heading'

const challenges = [
  {
    title: 'Revenue Stagnation',
    problem: 'Referrals and repeat clients have plateaued, and growth targets keep slipping.',
    fix: 'A predictable flow of new, qualified conversations every single month.',
  },
  {
    title: 'Slow Deal Closure',
    problem: 'Deals stall for months because you reach the wrong people too late.',
    fix: 'We engage the real decision-makers and their influencers from day one.',
  },
  {
    title: 'Disconnected Sales & Marketing',
    problem: 'Marketing generates noise, sales complains about lead quality.',
    fix: 'One shared ICP, one messaging framework, one pipeline both teams trust.',
  },
  {
    title: 'Internal Bottlenecks',
    problem: 'Your best people spend hours prospecting instead of closing.',
    fix: 'We handle research, outreach and booking — your team only attends meetings.',
  },
  {
    title: 'Inconsistent Lead Quality',
    problem: 'Too many meetings with people who will never buy.',
    fix: 'Every appointment is qualified against budget, authority, need and timing.',
  },
  {
    title: 'Frustrating Past Vendors',
    problem: 'Agencies that sent generic spam and burned your brand.',
    fix: 'Transparent reporting, local copy and a team accountable to your numbers.',
  },
]

export function Challenges() {
  return (
    <section id="challenges" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Challenges we solve"
          title="Sound familiar? You are not alone."
          description="These are the six problems Egyptian B2B leaders bring to us most often — and how we fix them."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => (
            <article key={c.title} className="flex flex-col rounded-2xl bg-card p-8 shadow-sm">
              <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{c.problem}</p>
              <div className="mt-6 flex gap-3 rounded-xl bg-accent p-4">
                <Check className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
                <p className="text-sm font-medium leading-relaxed text-foreground">{c.fix}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
