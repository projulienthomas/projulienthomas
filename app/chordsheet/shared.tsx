import Link from 'next/link'

export const APP_NAME = 'chordsheet'
export const APP_STORE_NAME = 'chordsheet: Chords & Lyrics'
export const SUPPORT_EMAIL = 'contact@hero-app.org'

export const APP_STORE_ID = '6843483664'
export const APP_STORE_LINK = `https://apps.apple.com/app/id${APP_STORE_ID}`

/**
 * Flip to true once the App Store listing is public: the landing page then redirects iPhones to
 * the store and shows a live download button, like /virtualdrum.
 */
export const STORES_LIVE = true

/** App Store link for an iPhone or iPad. Null on other devices, or while the listing is not public. */
export function getStoreLink(userAgent: string | null) {
  if (!userAgent || !STORES_LIVE) {
    return null
  }

  // iPadOS reports itself as a Mac: "Macintosh … Mobile".
  if (
    /(iphone|ipad|ipod)/i.test(userAgent) ||
    /macintosh.*mobile/i.test(userAgent)
  ) {
    return APP_STORE_LINK
  }

  return null
}

export const OG_IMAGE_PATH = '/chordsheet/opengraph-image'

export const sectionLabelClassName =
  'text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs'

const links = [
  { href: '/chordsheet', label: 'App overview' },
  { href: '/chordsheet/support', label: 'Support' },
  { href: '/chordsheet/privacy-policy', label: 'Privacy Policy' },
  { href: '/chordsheet/licenses', label: 'Licenses' },
]

/** Links between the chordsheet pages, without the current one. */
export function ChordsheetNav({ current }: { current: string }) {
  return (
    <nav
      aria-label="chordsheet resources"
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
          alt: 'chordsheet — chords and lyrics for guitarists, free on iPhone',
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
