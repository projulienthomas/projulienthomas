import Image from 'next/image'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { siApple } from 'simple-icons'
import {
  APP_NAME,
  APP_STORE_LINK,
  APP_STORE_NAME,
  APP_STORE_NAME_FR,
  GAME_COUNT,
  getStoreLink,
  STORES_LIVE,
  sectionLabelClassName,
  TwoPlayerGamesNav,
} from '../../2-player-games/shared'
import icon from './icon.png'

function AppleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d={siApple.path} />
    </svg>
  )
}

const storeLinkClassName =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:w-auto'

function StoreButton({ short = false }: { short?: boolean }) {
  if (!STORES_LIVE) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <span
          aria-disabled="true"
          className={`${storeLinkClassName} border-border text-muted-foreground border`}
        >
          <AppleIcon />
          App Store · coming soon
        </span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={APP_STORE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`${storeLinkClassName} bg-foreground text-background hover:bg-foreground/85`}
      >
        <AppleIcon />
        {short ? 'App Store' : 'Download on the App Store'}
      </a>
    </div>
  )
}

const steps = [
  {
    title: 'Lay the phone flat',
    body: 'Put the iPhone on a table between the two of you and sit face to face, one player at each end.',
  },
  {
    title: 'Pick a game',
    body: `Browse ${GAME_COUNT} mini-games by category, or go back to your favorites and the games you played last.`,
  },
  {
    title: 'Play your end',
    body: 'Each end of the screen has its own score and controls. The far side is drawn upside down, so both of you read it the right way up.',
  },
]

const features = [
  {
    title: `${GAME_COUNT} mini-games`,
    body: 'Air hockey, pool, chess, checkers, table tennis, tap battles, pairs and many more, all made for two players on one screen.',
  },
  {
    title: 'Made for face to face',
    body: 'One player at each end of the phone. Scores, controls and instructions face the player they belong to.',
  },
  {
    title: 'Quick matches',
    body: 'Most matches last a minute or two: easy to start, easy to ask for a rematch.',
  },
  {
    title: 'Tournaments',
    body: 'Play a best of 3, 5 or 7 across different games and let the tournament decide who wins the evening.',
  },
  {
    title: 'Scores that follow the session',
    body: 'Wins, draws, streaks and match history for the two of you, plus favorites to find your games again.',
  },
  {
    title: 'Offline and private',
    body: 'No account, no ads, no in-app purchases, no tracking. Everything stays on your iPhone.',
  },
]

const categories = [
  'Physics',
  'Reflex',
  'Movement',
  'Combat',
  'Sports',
  'Strategy',
  'Puzzle',
  'Party',
]

const faqs = [
  {
    q: 'How do two people play on one phone?',
    a: 'The iPhone lies flat between you, in portrait. Each player gets one end of the screen with their own score and controls, and the far player’s side is drawn upside down so both of you can read it.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Every game is on your phone and the app never connects to the internet.',
  },
  {
    q: 'Are there ads or in-app purchases?',
    a: 'No. No ads, no in-app purchases, no account and no tracking.',
  },
  {
    q: 'Can I play alone or online?',
    a: `No. ${APP_NAME} is made for two people sitting at the same table, on the same phone.`,
  },
  {
    q: 'Is there an iPad or Android version?',
    a: 'Not for now: the games are designed for an iPhone in portrait.',
  },
  {
    q: 'Une version française ?',
    a: `Sur l’App Store en français, l’application s’appelle « ${APP_STORE_NAME_FR} ». L’interface et les noms des jeux sont en anglais. Les parties se jouent à deux, face à face, sur un seul iPhone posé à plat, sans connexion et sans publicité.`,
  },
]

export default async function TwoPlayerGamesLanding() {
  const requestHeaders = await headers()
  const storeLink = getStoreLink(requestHeaders.get('user-agent'))

  if (storeLink) {
    redirect(storeLink)
  }

  return (
    <main className="pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-12 sm:pt-28 sm:pb-16">
        <Image
          src={icon}
          alt=""
          width={88}
          height={88}
          className="rounded-[22%]"
          priority
        />
        <p className={`${sectionLabelClassName} mt-8`}>Mobile app · iPhone</p>
        <h1 className="mt-5 max-w-[44rem] text-4xl leading-[1.02] font-medium tracking-[-0.05em] text-balance sm:text-6xl">
          {APP_STORE_NAME}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[38rem] text-lg leading-8 text-pretty">
          {GAME_COUNT} mini-games for two on one iPhone. Lay the phone flat
          between you, sit face to face and play from your own end of the screen
          — offline, no ads, no account.
        </p>
        <p className="text-muted-foreground mt-4 max-w-[38rem] text-base leading-7 text-pretty">
          {GAME_COUNT} mini-jeux à deux sur un seul iPhone posé à plat entre
          vous : chacun son côté de l’écran, face à face. Hors ligne, sans
          publicité, sans compte.
        </p>
      </header>

      <section
        aria-labelledby="download-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="download-heading" className={sectionLabelClassName}>
          Download
        </h2>
        <div className="mt-5">
          <StoreButton />
        </div>
      </section>

      <section
        aria-labelledby="how-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="how-heading" className={sectionLabelClassName}>
          How it works
        </h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="max-w-[22rem]">
              <p className="font-[family-name:var(--font-geist-mono)] text-xs">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="features-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="features-heading" className={sectionLabelClassName}>
          Features
        </h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature.title} className="max-w-[28rem]">
              <h3 className="text-lg font-medium tracking-[-0.02em]">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {feature.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="categories-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="categories-heading" className={sectionLabelClassName}>
          Categories
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {categories.map((item) => (
            <li
              key={item}
              className="border-border text-foreground rounded-full border px-3 py-1.5 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="faq-heading" className={sectionLabelClassName}>
          FAQ
        </h2>
        <div className="mt-8 max-w-[42rem] space-y-8">
          {faqs.map((item) => (
            <div key={item.q}>
              <h3 className="text-base font-medium tracking-[-0.01em]">
                {item.q}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="cta-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2
          id="cta-heading"
          className="max-w-[28rem] text-2xl font-medium tracking-[-0.03em] text-balance"
        >
          One phone. Two players. Best of three?
        </h2>
        <p className="text-muted-foreground mt-4 mb-6 max-w-[34rem] text-sm leading-6">
          {STORES_LIVE
            ? `Download ${APP_NAME} and settle it across the table, one mini-game at a time.`
            : `${APP_NAME} is coming to the App Store.`}
        </p>
        <StoreButton short />
      </section>

      <TwoPlayerGamesNav current="/2-player-games" />
    </main>
  )
}
