import type { Metadata } from 'next'
import {
  APP_NAME,
  GAME_COUNT,
  pageMetadata,
  SUPPORT_EMAIL,
  TwoPlayerGamesNav,
} from '../../../2-player-games/shared'

export const metadata: Metadata = pageMetadata({
  title: `${APP_NAME} Support`,
  description: `Help, frequently asked questions, and contact details for the ${APP_NAME} iPhone app.`,
  path: '/2-player-games/support',
})

const faqs = [
  {
    q: 'How do two people play on one phone?',
    a: 'Lay the iPhone flat on a table between you, in portrait, and sit face to face. Each player gets one end of the screen, with their own score and controls. The far player’s side is drawn upside down, so both of you read your side the right way up.',
  },
  {
    q: 'How do I pause or quit a match?',
    a: 'Hold the pause control at your end of the screen for about half a second: the menu opens as soon as the hold completes. From there you can resume, restart, read the rules or quit. Each player has one pause per match. Once yours is used, the control says “Exit”: tap it, hold “Quit?” until it says “Lift”, then lift your finger.',
  },
  {
    q: 'How do I reset the scores?',
    a: 'Open Settings and choose “Reset session”. It clears the wins, draws, streaks and match history of the session.',
  },
  {
    q: 'Does the app need an internet connection?',
    a: 'No. Every game works offline. An internet connection is only needed to download app updates from the App Store.',
  },
  {
    q: 'Are there ads or in-app purchases?',
    a: 'No. There are no ads, no in-app purchases and no account to create.',
  },
  {
    q: 'Can I play alone or online?',
    a: 'No. The games are made for two people sharing the same iPhone at the same table.',
  },
  {
    q: 'What happens to my scores if I delete the app?',
    a: 'Player names, scores, history, favorites and tournament progress are stored on your iPhone. Deleting the app deletes them from it. An iPhone backup may still contain a copy.',
  },
]

export default function TwoPlayerGamesSupport() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Support
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          {APP_NAME} – Support
        </h1>
        <p className="text-muted-foreground mt-5 max-w-[38rem] text-base leading-7 text-pretty">
          Help and support information for the {APP_NAME} iPhone app.
        </p>
      </header>

      <section
        aria-labelledby="about-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="about-heading"
          className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs"
        >
          About the app
        </h2>
        <p className="mt-4 max-w-[42rem] leading-7 text-pretty">
          {APP_NAME} is a collection of {GAME_COUNT} mini-games for two players
          on one iPhone: the phone lies flat between you and each of you plays
          from your own end of the screen.
        </p>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="faq-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Frequently asked questions
        </h2>
        <div className="mt-6 space-y-7">
          {faqs.map((item) => (
            <div key={item.q}>
              <h3 className="text-base font-medium tracking-[-0.01em]">
                {item.q}
              </h3>
              <p className="text-muted-foreground mt-2 leading-7 text-pretty">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="feedback-heading" className="py-8 sm:py-10">
        <h2
          id="feedback-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Support &amp; Feedback
        </h2>
        <p className="text-muted-foreground mt-4 max-w-[42rem] leading-7 text-pretty">
          Need help, found a bug, or have an idea for a game? Contact the
          developer by email. When possible, include your iPhone model, iOS
          version, the name of the game and a short description of the issue.
        </p>
        <address className="mt-6 not-italic">
          <p className="text-muted-foreground text-xs">Support email</p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="editorial-underline mt-2 inline-block font-medium"
          >
            {SUPPORT_EMAIL}
          </a>
        </address>
      </section>

      <TwoPlayerGamesNav current="/2-player-games/support" />
    </main>
  )
}
