import Link from 'next/link'

export const APP_NAME = 'virtualdrum'
export const SUPPORT_EMAIL = 'contact@hero-app.org'

export const APP_STORE_ID = '6840354235'
export const ANDROID_PACKAGE = 'com.doncarlos.virtualdrum'
export const APP_STORE_LINK = `https://apps.apple.com/app/id${APP_STORE_ID}`
export const PLAY_STORE_LINK = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`

/**
 * Flip to true once both store listings are public: the landing page then redirects phones to
 * their store and shows live download buttons, like /choose-your-team.
 */
export const STORES_LIVE = false

export const OG_IMAGE_PATH = '/virtualdrum/opengraph-image'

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
      siteName: APP_NAME,
      title,
      description,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: 'virtualdrum — a drum machine to play along with, free on iPhone and Android',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
      images: [OG_IMAGE_PATH],
    },
  }
}
