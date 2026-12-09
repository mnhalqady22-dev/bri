import { Challenges } from '@/components/site/challenges'
import { Contact } from '@/components/site/contact'
import { Faq } from '@/components/site/faq'
import { Hero } from '@/components/site/hero'
import { Process } from '@/components/site/process'
import { Results } from '@/components/site/results'
import { Services } from '@/components/site/services'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { Team } from '@/components/site/team'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { WhyUs } from '@/components/site/why-us'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Challenges />
        <Process />
        <WhyUs />
        <Team />
        <Results />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  )
}
