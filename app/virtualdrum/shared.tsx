import Link from 'next/link'

export const APP_NAME = 'virtualdrum'
export const SUPPORT_EMAIL = 'contact@hero-app.org'

export const sectionLabelClassName =
  'text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs'

const links = [
  { href: '/virtualdrum', label: 'App overview' },
  { href: '/virtualdrum/support', label: 'Support' },
  { href: '/virtualdrum/privacy-policy', label: 'Privacy Policy' },
  { href: '/virtualdrum/licenses', label: 'Licenses' },
]

/** Links between the virtualdrum pages, without the current one. */
export function VirtualdrumNav({ current }: { current: string }) {
  return (
    <nav
      aria-label="virtualdrum resources"
      className="border-border flex flex-wrap gap-x-7 gap-y-3 border-t pt-8 text-sm"
    >
      {links
        .filter((link) => link.href !== current)
        .map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              index === 0
                ? 'editorial-underline'
                : 'editorial-underline text-muted-foreground hover:text-foreground'
            }
          >
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        ))}
    </nav>
  )
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website' as const,
      url: path,
      title,
      description,
      images: [
        {
          url: '/virtualdrum.png',
          width: 1024,
          height: 1024,
          alt: 'virtualdrum app icon, a red drum kit',
        },
      ],
    },
    twitter: {
      card: 'summary' as const,
      title,
      description,
      images: ['/virtualdrum.png'],
    },
  }
}
