import { CalendarCheck, Database, Mail, Network as Linkedin, PhoneCall, Users } from 'lucide-react'
import { SectionHeading } from './section-heading'

const services = [
  {
    icon: CalendarCheck,
    title: 'Appointment Setting',
    body: 'Secure meetings with C-level decision-makers across Egypt — booked straight into your calendar.',
  },
  {
    icon: Mail,
    title: 'Cold Email Outreach',
    body: 'Targeted, inbox-ready campaigns tailored to Egyptian businesses, in English or Arabic.',
  },
  {
    icon: PhoneCall,
    title: 'Cold & Intent Calling',
    body: 'Direct phone outreach by native Egyptian SDR experts who know how local buyers talk and decide.',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn Lead Generation',
    body: 'Executive outreach and relationship building on LinkedIn that warms up accounts before the first call.',
  },
  {
    icon: Database,
    title: 'Lead Research & ICP Building',
    body: 'Verified databases of companies in Cairo, Alexandria, the New Capital and across every governorate.',
  },
  {
    icon: Users,
    title: 'Outsourced SDR Teams & CRM Consulting',
    body: 'Dedicated SDR pods plus CRM setup on HubSpot, Pipedrive or Salesforce so no lead slips through.',
  },
]

export function Services() {
  return (
    <section id="services" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Omnichannel services"
          title="Every outbound channel, run by one team"
          description="We combine email, calling, LinkedIn and WhatsApp into one coordinated sequence so Egyptian decision-makers hear from you where they actually respond."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-sky transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-foreground">{s.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
