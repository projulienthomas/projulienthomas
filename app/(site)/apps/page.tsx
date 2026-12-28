import type { Metadata } from 'next'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import type { SimpleIcon } from 'simple-icons'
import { siApple, siGoogleplay } from 'simple-icons'
import { EMAIL } from '../../data'
import { SITE_NAME, WEBSITE_URL } from '@/lib/constants'
import * as chooseYourTeam from '../../choose-your-team/shared'
import * as chordsheet from '../../chordsheet/shared'
import * as twoPlayerGames from '../../2-player-games/shared'
import * as virtualdrum from '../../virtualdrum/shared'
import chooseYourTeamIcon from '../choose-your-team/icon.png'
import chordsheetIcon from '../chordsheet/icon.png'
import twoPlayerGamesIcon from '../2-player-games/icon.png'
import virtualdrumIcon from '../virtualdrum/icon.png'

const ARROW_OUT = '↗︎'
const path = '/apps'
const title = 'Apps'
const description =
  'The mobile apps Julien Thomas designs, builds and publishes himself: Choose Your Team, virtualdrum, chordsheet and 2 Player Games. Offline, no ads, no account.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    url: path,
    siteName: SITE_NAME,
    title: `${title} | ${SITE_NAME}`,
    description,
  },
}

type Store = {
  name: 'App Store' | 'Google Play'
  href: string
  /** False while that store's listing is not public: shown as "coming soon", without a link. */
  live: boolean
}

type CatalogApp = {
  name: string
  href: string
  icon: StaticImageData
  category: string
  since: string
  summary: string
  facts: string[]
  stores: Store[]
}

/**
 * Store links and live flags come from each app's own shared file, so this page follows them
 * when a listing goes public.
 */
const APPS: CatalogApp[] = [
  {
    name: chooseYourTeam.APP_NAME,
    href: chooseYourTeam.productPaths.en,
    icon: chooseYourTeamIcon,
    category: 'Party & games',
    since: '2025',
    summary:
      'Everyone puts a finger on the screen and the app splits the group into random teams, then keeps the score.',
    facts: ['Up to 10 players', 'English and French', 'Free'],
    stores: [
      { name: 'App Store', href: chooseYourTeam.APP_STORE_LINK, live: true },
      { name: 'Google Play', href: chooseYourTeam.PLAY_STORE_LINK, live: true },
    ],
  },
  {
    name: virtualdrum.APP_NAME,
    href: '/virtualdrum',
    icon: virtualdrumIcon,
    category: 'Music',
    since: '2026',
    summary:
      'A drum machine to play along with. Pick a groove, set the tempo and practice your guitar with a real-sounding drummer.',
    facts: ['38 grooves in 9 styles', 'Real drum sounds', 'Free'],
    stores: [
      {
        name: 'App Store',
        href: virtualdrum.APP_STORE_LINK,
        live: virtualdrum.APP_STORE_LIVE,
      },
      {
        name: 'Google Play',
        href: virtualdrum.PLAY_STORE_LINK,
        live: virtualdrum.PLAY_STORE_LIVE,
      },
    ],
  },
  {
    name: chordsheet.APP_NAME,
    href: '/chordsheet',
    icon: chordsheetIcon,
    category: 'Music',
    since: '2026',
    summary:
      'A songbook for guitarists. Lyrics with every chord on the syllable where it changes, and a drum groove for each song.',
    facts: ['24 songs built in', 'Transpose and capo', 'Free'],
    stores: [
      {
        name: 'App Store',
        href: chordsheet.APP_STORE_LINK,
        live: chordsheet.STORES_LIVE,
      },
    ],
  },
  {
    name: twoPlayerGames.APP_NAME,
    href: '/2-player-games',
    icon: twoPlayerGamesIcon,
    category: 'Games',
    since: '2026',
    summary: `${twoPlayerGames.GAME_COUNT} mini-games for two on one iPhone. Lay the phone flat between you and play face to face, each from your own end of the screen.`,
    facts: [
      `${twoPlayerGames.GAME_COUNT} mini-games`,
      'Two players, one phone',
    ],
    stores: [
      {
        name: 'App Store',
        href: twoPlayerGames.APP_STORE_LINK,
        live: twoPlayerGames.STORES_LIVE,
      },
    ],
  },
]

const liveCount = (store: Store['name']) =>
  APPS.filter((app) => app.stores.some((s) => s.name === store && s.live))
    .length

const totals = [
  { label: 'Apps', value: APPS.length },
  { label: 'On the App Store', value: liveCount('App Store') },
  { label: 'On Google Play', value: liveCount('Google Play') },
]

const principles = [
  {
    title: 'Offline',
    body: 'Everything an app needs lives on the phone. It works on a plane, in a rehearsal room or in the garden.',
  },
  {
    title: 'No ads, no account',
    body: 'Open the app and use it. Nothing to sign up for and nothing interrupting the screen.',
  },
  {
    title: 'One job each',
    body: 'Each app does one thing and gets there in a couple of taps.',
  },
]

const catalogSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Apps by Julien Thomas',
  url: `${WEBSITE_URL}${path}`,
  itemListElement: APPS.map((app, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: app.name,
    url: `${WEBSITE_URL}${app.href}`,
  })),
}

const labelClassName =
  'text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs'
const smallLabelClassName =
  'text-muted-foreground font-[family-name:var(--font-geist-mono)] text-[11px] leading-5'

function StoreIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  )
}

const STORE_ICONS: Record<Store['name'], SimpleIcon> = {
  'App Store': siApple,
  'Google Play': siGoogleplay,
}

const storeButtonClassName =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'

function StoreButton({ store }: { store: Store }) {
  const icon = STORE_ICONS[store.name]

  if (!store.live) {
    return (
      <span
        aria-disabled="true"
        className={`${storeButtonClassName} border-border text-muted-foreground border`}
      >
        <StoreIcon icon={icon} />
        {store.name} · coming soon
      </span>
    )
  }

  return (
    <a
      href={store.href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        store.name === 'App Store'
          ? `${storeButtonClassName} bg-foreground text-background hover:bg-foreground/85`
          : `${storeButtonClassName} border-border text-foreground hover:bg-muted border`
      }
    >
      <StoreIcon icon={icon} />
      {store.name}
    </a>
  )
}

function AppRow({ app, index }: { app: CatalogApp; index: number }) {
  const platforms = app.stores.some(
    (store) => store.name === 'Google Play' && store.live,
  )
    ? 'iPhone · Android'
    : 'iPhone'

  return (
    <li className="border-border grid gap-x-8 gap-y-5 border-t py-8 sm:grid-cols-[88px_minmax(0,1fr)] sm:py-10">
      <Link
        href={app.href}
        aria-hidden="true"
        tabIndex={-1}
        className="block w-[72px] sm:w-[88px]"
      >
        <Image
          src={app.icon}
          alt=""
          width={88}
          height={88}
          priority={index < 2}
          className="h-auto w-full rounded-[22%] transition-transform duration-500 ease-out hover:scale-[1.03]"
        />
      </Link>

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-2xl leading-tight font-medium tracking-[-0.03em] sm:text-3xl">
            <Link href={app.href} className="editorial-underline">
              {app.name}
            </Link>
          </h3>
          <p className={smallLabelClassName}>
            {String(index + 1).padStart(2, '0')} /{' '}
            {String(APPS.length).padStart(2, '0')}
          </p>
        </div>
        <p className={`${smallLabelClassName} mt-2`}>
          {app.category} · {platforms} · Since {app.since}
        </p>
        <p className="text-muted-foreground mt-4 max-w-[36rem] text-base leading-7 text-pretty">
          {app.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {app.facts.map((fact) => (
            <li
              key={fact}
              className="border-border text-foreground rounded-full border px-3 py-1.5 text-sm"
            >
              {fact}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium">
          <div className="flex flex-wrap gap-2.5">
            {app.stores.map((store) => (
              <StoreButton key={store.name} store={store} />
            ))}
          </div>
          <Link href={app.href} className="editorial-underline">
            App page <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </li>
  )
}

export default function Apps() {
  return (
    <main className="pb-16 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />

      <header className="reveal pt-20 pb-12 sm:pt-28 sm:pb-16">
        <p className={labelClassName}>Mobile apps · iPhone and Android</p>
        <h1 className="mt-6 max-w-[40rem] text-5xl leading-[0.96] font-medium tracking-[-0.055em] text-balance sm:text-7xl">
          Apps
        </h1>
        <p className="text-muted-foreground mt-7 max-w-[38rem] text-lg leading-8 text-pretty">
          Small apps I design, build and publish myself. Each one works offline,
          with no ads and no account.
        </p>
        <dl className="border-border mt-10 grid grid-cols-3 border-t sm:mt-14">
          {totals.map((total) => (
            <div key={total.label} className="pt-5">
              <dt className={smallLabelClassName}>{total.label}</dt>
              <dd className="mt-2 text-3xl font-medium tracking-[-0.04em] tabular-nums sm:text-4xl">
                {String(total.value).padStart(2, '0')}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <section
        className="reveal reveal-delay-1"
        aria-labelledby="catalog-title"
      >
        <h2 id="catalog-title" className={labelClassName}>
          01 / Catalog
        </h2>
        <ol className="border-border mt-7 border-b sm:mt-9">
          {APPS.map((app, index) => (
            <AppRow key={app.name} app={app} index={index} />
          ))}
        </ol>
      </section>

      <section
        className="reveal reveal-delay-2 mt-16 sm:mt-24"
        aria-labelledby="principles-title"
      >
        <h2 id="principles-title" className={labelClassName}>
          02 / What they share
        </h2>
        <div className="border-border mt-7 grid border-t sm:mt-9 sm:grid-cols-3">
          {principles.map((principle, index) => (
            <article
              key={principle.title}
              className="border-border border-b py-6 sm:border-r sm:px-6 sm:py-8 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
            >
              <p className={smallLabelClassName}>
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-lg font-medium">{principle.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-6 text-pretty">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="reveal reveal-delay-3 mt-16 sm:mt-24"
        aria-labelledby="apps-contact-title"
      >
        <h2 id="apps-contact-title" className={labelClassName}>
          03 / Contact
        </h2>
        <p className="mt-5 max-w-[34rem] text-xl leading-8 font-medium tracking-[-0.02em] text-pretty sm:text-2xl sm:leading-9">
          A bug, an idea, or an app you would like built?
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="editorial-underline mt-6 inline-block text-base font-medium"
        >
          {EMAIL} <span aria-hidden="true">{ARROW_OUT}</span>
        </a>
        <nav
          aria-label="More from Julien Thomas"
          className="border-border mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t pt-8 text-sm"
        >
          <Link href="/#work" className="editorial-underline">
            All work <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/jt-company"
            className="editorial-underline text-muted-foreground hover:text-foreground"
          >
            JT Company <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </section>
    </main>
  )
}
