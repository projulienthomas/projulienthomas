import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SITE_NAME, WEBSITE_URL } from '@/lib/constants'
import {
  ANDROID_PACKAGE,
  APP_NAME,
  APP_STORE_ID,
  APP_STORE_LINK,
  APP_STORE_LIVE,
  AVAILABILITY,
  PLAY_STORE_LINK,
  PLAY_STORE_LIVE,
  pageMetadata,
} from '../../virtualdrum/shared'

const description = `A drum machine to play along with: real acoustic drum sounds, 38 grooves in 9 styles plus a metronome, tap tempo, count-in and fills. Free on ${AVAILABILITY} — offline, no ads, no account.`

const liveStoreLinks = [
  ...(APP_STORE_LIVE ? [APP_STORE_LINK] : []),
  ...(PLAY_STORE_LIVE ? [PLAY_STORE_LINK] : []),
]
const path = '/virtualdrum'

const meta = pageMetadata({
  title: 'virtualdrum — Drum machine to play along with',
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
    'drum machine app',
    'drum beats for guitar practice',
    'backing drums',
    'metronome app',
    'tap tempo',
    'boîte à rythmes',
    'batterie pour guitariste',
    'application iPhone',
    'application Android',
  ],
  openGraph: {
    ...meta.openGraph,
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
  },
  // Smart banners and app links only make sense for a store whose listing is public.
  other: {
    ...(APP_STORE_LIVE
      ? {
          'apple-itunes-app': `app-id=${APP_STORE_ID}`,
          'al:ios:url': 'virtualdrum://',
          'al:ios:app_store_id': APP_STORE_ID,
          'al:ios:app_name': APP_NAME,
        }
      : {}),
    ...(PLAY_STORE_LIVE
      ? {
          'google-play-app': `app-id=${ANDROID_PACKAGE}`,
          'al:android:url': 'virtualdrum://',
          'al:android:package': ANDROID_PACKAGE,
          'al:android:app_name': APP_NAME,
        }
      : {}),
    ...(liveStoreLinks.length > 0 ? { 'al:web:should_fallback': 'true' } : {}),
  },
}

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: APP_NAME,
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Music',
  operatingSystem: PLAY_STORE_LIVE ? 'iOS, Android' : 'iOS',
  description,
  url: `${WEBSITE_URL}${path}`,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
  },
  ...(liveStoreLinks.length > 0
    ? { downloadUrl: liveStoreLinks, installUrl: liveStoreLinks }
    : {}),
  author: {
    '@type': 'Person',
    name: 'Julien Thomas',
    url: WEBSITE_URL,
  },
  featureList: [
    'Real acoustic drum samples with velocity layers and brushes',
    '38 grooves in 9 styles, plus a metronome',
    '4/4, 3/4, 6/8 and 12/8',
    'Tempo 40–240 BPM with tap tempo',
    'Count-in and automatic fills every 4 or 8 bars',
    'Master volume and three-band equalizer',
    'Favorites',
    'Works fully offline, no ads, no tracking',
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is virtualdrum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A drum machine to practice guitar or bass with. Pick one of 38 grooves, set the tempo and press play: the app plays a real-sounding acoustic drum kit.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is virtualdrum free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. The app is free on ${AVAILABILITY}, with no ads, no account and no tracking.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Does it work offline?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. All sounds are on the device and the app makes no network requests.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which styles are included?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Rock, pop, blues, funk, metal, reggae, jazz, latin and country, in 4/4, 3/4, 6/8 and 12/8, plus a plain metronome.',
      },
    },
  ],
}

export default function VirtualdrumLayout({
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
