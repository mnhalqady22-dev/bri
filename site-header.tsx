'use client'

import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        solid ? 'border-b border-border bg-background/95 shadow-sm backdrop-blur' : 'bg-transparent',
      )}
    >
      <div
        className={cn(
          'hidden border-b text-xs md:block',
          solid ? 'border-border text-muted-foreground' : 'border-primary-foreground/15 text-primary-foreground/80',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <span>B2B lead generation for companies across Egypt</span>
          <div className="flex items-center gap-5">
            <a href={`mailto:${site.email}`} className="hover:underline">
              {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:underline">
              <Phone className="size-3" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a href="#top" aria-label="BridgeX B2B home">
          <Logo tone={solid ? 'dark' : 'light'} />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  solid ? 'text-foreground hover:text-coral' : 'text-primary-foreground/90 hover:text-primary-foreground',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
              solid
                ? 'border-border text-foreground hover:bg-secondary'
                : 'border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10',
            )}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp Us
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Book a Call
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={cn('rounded-lg p-2 lg:hidden', solid ? 'text-foreground' : 'text-primary-foreground')}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-border bg-background lg:hidden">
          <ul className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 px-6 pb-6">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Book a Call
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <p className="pt-2 text-center text-sm text-muted-foreground">
              {site.email} · {site.phoneDisplay}
            </p>
          </div>
        </div>
      ) : null}
    </header>
  )
}
