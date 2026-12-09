'use client'

import { useState } from 'react'
import { Briefcase, CheckCircle2, Headset, PenLine, Search, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const roles = [
  {
    id: 'am',
    icon: Briefcase,
    title: 'Account Manager',
    summary: 'Your single point of contact and the owner of your pipeline targets.',
    duties: [
      'Runs onboarding and builds your Ideal Customer Profile',
      'Weekly performance reports and monthly strategy reviews',
      'Coordinates the whole squad around your goals',
    ],
  },
  {
    id: 'sdr',
    icon: Headset,
    title: 'Sales Development Representative (SDR)',
    summary: 'Native Egyptian callers who turn interest into confirmed meetings.',
    duties: [
      'Cold and intent-based calling in Arabic and English',
      'Handles replies across email, LinkedIn and WhatsApp',
      'Qualifies and books meetings straight into your calendar',
    ],
  },
  {
    id: 'research',
    icon: Search,
    title: 'Lead Researcher',
    summary: 'Builds verified lists of the exact companies and people you want to reach.',
    duties: [
      'Maps decision-makers in Cairo, Alexandria and beyond',
      'Verifies emails, phone numbers and job titles',
      'Enriches accounts with buying signals and triggers',
    ],
  },
  {
    id: 'copy',
    icon: PenLine,
    title: 'B2B Copywriter',
    summary: 'Writes outreach that sounds human, local and relevant to each segment.',
    duties: [
      'Bilingual email and LinkedIn sequences',
      'Call scripts and objection-handling playbooks',
      'Continuous A/B testing of subject lines and offers',
    ],
  },
  {
    id: 'deliverability',
    icon: ShieldCheck,
    title: 'Email Deliverability Tech Expert',
    summary: 'Keeps your emails out of spam and your domain reputation spotless.',
    duties: [
      'Domain, SPF, DKIM and DMARC setup',
      'Inbox warm-up and sending infrastructure',
      'Daily monitoring of bounce and spam rates',
    ],
  },
]

export function Team() {
  const [active, setActive] = useState(roles[0].id)
  const role = roles.find((r) => r.id === active) ?? roles[0]

  return (
    <section id="team" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Your dedicated squad"
          title="Meet the team behind your project"
          description="Five specialists, one shared goal: filling your calendar with qualified Egyptian decision-makers."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          <div role="tablist" aria-label="Team roles" className="flex flex-col gap-2 lg:col-span-2">
            {roles.map((r) => (
              <button
                key={r.id}
                id={`tab-${r.id}`}
                role="tab"
                type="button"
                aria-selected={active === r.id}
                aria-controls={`panel-${r.id}`}
                onClick={() => setActive(r.id)}
                className={cn(
                  'flex items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all',
                  active === r.id
                    ? 'bg-card shadow-md ring-1 ring-border'
                    : 'text-muted-foreground hover:bg-card/60 hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-xl',
                    active === r.id ? 'bg-primary text-primary-foreground' : 'bg-background text-sky',
                  )}
                >
                  <r.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-semibold">{r.title}</span>
              </button>
            ))}
          </div>

          <div
            id={`panel-${role.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${role.id}`}
            key={role.id}
            className="animate-in fade-in slide-in-from-right-2 flex flex-col gap-6 rounded-3xl bg-card p-8 shadow-sm duration-300 md:p-12 lg:col-span-3"
          >
            <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-sky">
              <role.icon className="size-7" aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-extrabold text-foreground md:text-3xl">{role.title}</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">{role.summary}</p>
            <ul className="flex flex-col gap-3">
              {role.duties.map((d) => (
                <li key={d} className="flex gap-3 text-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-coral" aria-hidden="true" />
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
