import { MessageCircle } from 'lucide-react'
import { site } from '@/lib/site'

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BridgeX B2B on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl ring-4 ring-background/60 transition-transform hover:scale-110"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  )
}
