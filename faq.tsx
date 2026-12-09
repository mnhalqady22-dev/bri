import { Plus } from 'lucide-react'
import { SectionHeading } from './section-heading'

const faqs = [
  {
    q: 'Do you only work with companies targeting Egypt?',
    a: 'Yes. BridgeX B2B focuses exclusively on the Egyptian market. That focus lets us maintain verified local data, native SDRs and messaging that resonates with Egyptian decision-makers.',
  },
  {
    q: 'How quickly will I see my first meetings?',
    a: 'Most clients receive their first qualified appointments within 30 days. The first two weeks go into ICP research, list building, copywriting and email infrastructure setup.',
  },
  {
    q: 'Which channels do you use?',
    a: 'We combine cold email, LinkedIn, cold and intent-based calling, and WhatsApp follow-ups into one coordinated omnichannel sequence.',
  },
  {
    q: 'Do you run outreach in Arabic or English?',
    a: 'Both. Our copywriters and SDRs are bilingual, and we choose the language based on the industry, seniority and company profile of each segment.',
  },
  {
    q: 'What does a "qualified" meeting mean?',
    a: 'Before booking, our SDRs confirm the prospect matches your ICP and has a real need, the authority to decide or influence, and a realistic buying timeline.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Pricing depends on your monthly meeting goal, the number of channels and your target segment. Share your goals in the quote form and we will send a tailored proposal within one business day.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-card p-6 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  className="size-5 shrink-0 text-coral transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
