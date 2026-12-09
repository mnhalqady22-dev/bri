export const site = {
  name: 'BridgeX B2B',
  domain: 'bridgexb2b.com',
  email: 'hello@bridgexb2b.com',
  phoneDisplay: '+20 109 248 0773',
  phoneLocal: '01092480773',
  phoneHref: 'tel:+201092480773',
  whatsappHref: 'https://wa.me/201092480773',
  market: 'Egypt Only',
}

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Our Process' },
  { href: '#challenges', label: 'Challenges Solved' },
  { href: '#team', label: 'Team' },
  { href: '#results', label: 'Results' },
  { href: '#faq', label: 'FAQ' },
]

export function whatsappLink(message?: string) {
  return message ? `${site.whatsappHref}?text=${encodeURIComponent(message)}` : site.whatsappHref
}
