import Link from 'next/link'

export const APP_NAME = 'virtualdrum'
export const SUPPORT_EMAIL = 'contact@hero-app.org'

export const APP_STORE_ID = '6840354235'
export const ANDROID_PACKAGE = 'com.doncarlos.virtualdrum'
export const APP_STORE_LINK = `https://apps.apple.com/app/id${APP_STORE_ID}`
export const PLAY_STORE_LINK = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`

/**
 * Each flag flips to true once that store's listing is public: the landing page and
 * /virtualdrum/download then send that platform's phones to the store, and the button goes live.
 * Google Play stays off until the closed test ends and production access is granted.
 */
export const APP_STORE_LIVE = true
export const PLAY_STORE_LIVE = false

/** Where the app can be installed today, for copy that names the platforms. */
export const AVAILABILITY = PLAY_STORE_LIVE
  ? 'iPhone and Android'
  : 'iPhone, with Android coming soon'
export const AVAILABILITY_FR = PLAY_STORE_LIVE
  ? 'iPhone et Android'
  : 'iPhone, bientôt sur Android'

/** Store to send a phone to. Null on desktop, or when that phone's store listing is not public. */
export function getStoreLink(userAgent: string | null) {
  if (!userAgent) {
    return null
  }

  if (/android/i.test(userAgent)) {
    return PLAY_STORE_LIVE ? PLAY_STORE_LINK : null
  }

  // iPadOS reports itself as a Mac: "Macintosh … Mobile".
  if (
    /(iphone|ipad|ipod)/i.test(userAgent) ||
    /macintosh.*mobile/i.test(userAgent)
  ) {
    return APP_STORE_LIVE ? APP_STORE_LINK : null
  }

  return null
}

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
          alt: `virtualdrum — a drum machine to play along with, free on ${AVAILABILITY}`,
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
