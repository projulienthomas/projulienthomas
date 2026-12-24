import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SITE_NAME, WEBSITE_URL } from '@/lib/constants'
import {
  APP_NAME,
  APP_STORE_ID,
  APP_STORE_LINK,
  APP_STORE_NAME,
  STORES_LIVE,
  pageMetadata,
} from '../../chordsheet/shared'

const description =
  'A songbook for guitarists: chord sheets with each chord on the syllable where it changes, transpose, capo, auto-scroll and chord diagrams, plus a suggested drum groove to play in virtualdrum. Free on iPhone — offline, no ads, no account.'
const path = '/chordsheet'

const meta = pageMetadata({
  title: 'chordsheet — Chords & Lyrics for guitarists',
  description,
  path,
})

export const metadata: Metadata = {
  ...meta,
  title: {
    absolute: `${meta.title} | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: APP_NAME,
  category: 'music',
  keywords: [
    'chord sheet app',
    'chords and lyrics',
    'guitar songbook',
    'ChordPro reader',
    'transpose chords',
    'capo',
    'grille d’accords',
    'paroles et accords guitare',
    'application iPhone',
  ],
  openGraph: {
    ...meta.openGraph,
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
  },
  // Smart banner and app links only make sense once the listing is public.
  other: STORES_LIVE
    ? {
        'apple-itunes-app': `app-id=${APP_STORE_ID}`,
        'al:ios:url': 'chordsheet://',
        'al:ios:app_store_id': APP_STORE_ID,
        'al:ios:app_name': APP_STORE_NAME,
        'al:web:should_fallback': 'true',
      }
    : {},
}

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: APP_NAME,
  alternateName: APP_STORE_NAME,
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Music',
  operatingSystem: 'iOS',
  description,
  url: `${WEBSITE_URL}${path}`,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
  },
  ...(STORES_LIVE
    ? {
        downloadUrl: APP_STORE_LINK,
        installUrl: APP_STORE_LINK,
      }
    : {}),
  author: {
    '@type': 'Person',
    name: 'Julien Thomas',
    url: WEBSITE_URL,
  },
  featureList: [
    'Lyrics with each chord placed on the syllable where it changes',
    '24 public-domain songs built in, with our own chords',
    'Paste text or import ChordPro files; chords-over-lyrics text is converted',
    'Transpose, capo, text size and auto-scroll',
    'Guitar chord diagrams',
    'Suggested drum groove for each song, playable in virtualdrum',
    'Works fully offline, no ads, no tracking',
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is chordsheet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A songbook for guitarists on iPhone. Each song shows its lyrics with every chord placed on the syllable where it changes, with transpose, capo, auto-scroll and chord diagrams.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is chordsheet free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The app is free on iPhone, with no ads, no account and no tracking.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I add my own songs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Paste the text, import a ChordPro file (.cho, .chordpro, .crd, .pro, .txt) or open it from the Files app. Text with chords above the lyrics is converted automatically.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does it work with virtualdrum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Each song suggests a drum groove (style, tempo and time signature). Tap Play in virtualdrum and the companion drum machine app opens on that groove and tempo.',
      },
    },
  ],
}

export default function ChordsheetLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  )
}
