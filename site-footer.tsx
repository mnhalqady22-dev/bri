import { navLinks, site } from '@/lib/site'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="bg-slate-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Logo tone="light" />
          <p className="max-w-xs leading-relaxed text-primary-foreground/70">
            Omnichannel B2B lead generation and appointment setting for companies selling in Egypt.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Quick links</h2>
          <ul className="grid grid-cols-2 gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-primary-foreground/85 hover:text-primary-foreground">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="text-primary-foreground/85 hover:text-primary-foreground">
                Get a Quote
              </a>
            </li>
          </ul>
        </nav>
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Contact</h2>
          <ul className="flex flex-col gap-3 text-primary-foreground/85">
            <li>Target Market: {site.market}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-primary-foreground">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-primary-foreground">
                {site.phoneDisplay} ({site.phoneLocal})
              </a>
            </li>
            <li>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-coral hover:underline"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-sm text-primary-foreground/60">
          © 2026 BridgeX B2B. All rights reserved. Serving B2B Companies Across Egypt.
        </p>
      </div>
    </footer>
  )
}
