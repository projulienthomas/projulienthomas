import Link from 'next/link'

/** Name under the icon on the home screen. */
export const APP_NAME = '2 Player Games'
export const APP_STORE_NAME = '2 Player Games: Same Screen'
export const APP_STORE_NAME_FR = 'Jeux à 2 : Même Écran'
export const SUPPORT_EMAIL = 'contact@hero-app.org'

export const GAME_COUNT = 184

export const APP_STORE_ID = '6852022886'
export const APP_STORE_LINK = `https://apps.apple.com/app/id${APP_STORE_ID}`

/**
 * The app is in TestFlight beta. Flip to true once the App Store listing is public: the landing
 * page and /2-player-games/download then send iPhones to the store and the download button goes
 * live, like /chordsheet.
 *
 * app/(site)/2-player-games/icon.png is a copy of the app's assets/images/icon.png (1024 px): copy it again
 * over this one when the app icon changes.
 */
export const STORES_LIVE = false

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

export const OG_IMAGE_PATH = '/2-player-games/opengraph-image'
export const OG_IMAGE_ALT = `${APP_NAME} — ${GAME_COUNT} offline mini-games for two players on one iPhone`

export const sectionLabelClassName =
  'text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs'

const links = [
  { href: '/2-player-games', label: 'App overview' },
  { href: '/2-player-games/support', label: 'Support' },
  { href: '/2-player-games/privacy-policy', label: 'Privacy Policy' },
]

/** Links between the 2 Player Games pages, without the current one. */
export function TwoPlayerGamesNav({ current }: { current: string }) {
  return (
    <nav
      aria-label="2 Player Games resources"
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
          alt: OG_IMAGE_ALT,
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
