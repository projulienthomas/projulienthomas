import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SITE_NAME, WEBSITE_URL } from '@/lib/constants'
import {
  APP_NAME,
  APP_STORE_ID,
  APP_STORE_LINK,
  APP_STORE_NAME,
  APP_STORE_NAME_FR,
  GAME_COUNT,
  STORES_LIVE,
  pageMetadata,
} from '../../2-player-games/shared'

const description = `${GAME_COUNT} mini-games for two players on one iPhone: lay the phone flat between you and play face to face, one at each end. Air hockey, pool, chess, checkers, ping-pong, tap battles and many more — offline, no ads, no account.`
const path = '/2-player-games'

const meta = pageMetadata({
  title: `${APP_STORE_NAME} — Offline mini-games for two`,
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
  category: 'games',
  keywords: [
    '2 player games',
    'two player games same screen',
    'games for two on one phone',
    'offline mini games',
    'local multiplayer iPhone',
    'jeux à 2',
    'jeux à deux sur le même écran',
    'mini-jeux hors ligne',
    'application iPhone',
  ],
  openGraph: {
    ...meta.openGraph,
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
  },
  // The smart banner only makes sense once the listing is public.
  other: STORES_LIVE
    ? {
        'apple-itunes-app': `app-id=${APP_STORE_ID}`,
      }
    : {},
}

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: APP_STORE_NAME,
  alternateName: [APP_NAME, APP_STORE_NAME_FR],
  applicationCategory: 'GameApplication',
  operatingSystem: 'iOS',
  description,
  url: `${WEBSITE_URL}${path}`,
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
    `${GAME_COUNT} original mini-games for two players on one iPhone`,
    'One player at each end of the phone, each with their own score and controls',
    'Physics, reflex, movement, combat, sports, strategy, puzzle and party games',
    'Quick matches of one to a few minutes',
    'Tournaments over several games',
    'Session scores, match history and favorites',
    'Works fully offline, no ads, no in-app purchases, no tracking',
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: `What is ${APP_NAME}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `A collection of ${GAME_COUNT} mini-games for two players who share one iPhone. The phone lies flat on a table between the players, who face each other and each play from their own end of the screen.`,
      },
    },
    {
      '@type': 'Question',
      name: 'How do two people play on one phone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Each player gets one end of the screen, with their own score and controls. The far player’s side is drawn upside down, so both players read their side the right way up.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does it work offline?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every game is on the device and the app makes no network requests.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there ads or in-app purchases?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. There are no ads, no in-app purchases, no account and no tracking.',
      },
    },
  ],
}

export default function TwoPlayerGamesLayout({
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
