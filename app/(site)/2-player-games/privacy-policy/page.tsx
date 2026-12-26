import type { Metadata } from 'next'
import {
  APP_NAME,
  pageMetadata,
  SUPPORT_EMAIL,
  TwoPlayerGamesNav,
} from '../../../2-player-games/shared'

export const metadata: Metadata = pageMetadata({
  title: `${APP_NAME} Privacy Policy`,
  description: `Privacy policy for the ${APP_NAME} iPhone app, which works offline and does not collect personal data.`,
  path: '/2-player-games/privacy-policy',
})

const sections = [
  {
    id: 'summary',
    title: 'Your privacy',
    body: [
      `${APP_NAME} respects your privacy.`,
      'The app does not collect any personal data and shares nothing with the developer or with third parties. It works entirely offline, makes no network requests, and does not use user accounts, analytics, advertising, or tracking.',
    ],
  },
  {
    id: 'data',
    title: 'Data stored on your device',
    body: [
      'To work the way you left it, the app saves the following on your device only: player names, settings, favorites, recently played games, session scores, match history and tournament progress, as well as which games and instructions you have opened and how often each game was played.',
      'The app never sends this information anywhere. If you back up your iPhone, the backup may include it. “Reset session” in Settings clears the wins, draws, streaks and match history. Deleting the app removes everything.',
    ],
  },
  {
    id: 'microphone',
    title: 'Sound and microphone',
    body: [
      `${APP_NAME} plays sounds and music. It never uses the microphone and never records audio. The sound library it is built on includes recording features, which is why the app includes a microphone description for the app, but the app never turns them on and the microphone permission is never requested.`,
    ],
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: [
      'The app does not use third-party SDKs for analytics, advertising, crash reporting, or tracking, and contains no in-app purchases. Updates are delivered by the App Store, under Apple’s own privacy policy.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    body: ['The app collects no information from anyone, children included.'],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: [
      'If the app changes in a way that affects privacy, this policy will be updated accordingly.',
    ],
  },
]

export default function TwoPlayerGamesPrivacyPolicy() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Legal
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          Privacy Policy · {APP_NAME}
        </h1>
        <p className="text-muted-foreground mt-5 text-sm">
          Last updated: <time dateTime="2026-12">December 2026</time>
        </p>
      </header>

      {sections.map((section) => (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="border-border border-b py-8 sm:py-10"
        >
          <h2
            id={`${section.id}-heading`}
            className="text-xl font-medium tracking-[-0.025em]"
          >
            {section.title}
          </h2>
          <div className="text-muted-foreground mt-4 space-y-4 leading-7 text-pretty">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="contact-heading" className="py-8 sm:py-10">
        <h2
          id="contact-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Contact
        </h2>
        <p className="text-muted-foreground mt-4 leading-7 text-pretty">
          If you have any questions about this Privacy Policy, you can contact:
        </p>
        <address className="mt-6 not-italic">
          <p className="font-medium">Julien Thomas · JT Company</p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="editorial-underline text-muted-foreground hover:text-foreground mt-1 inline-block"
          >
            {SUPPORT_EMAIL}
          </a>
        </address>
      </section>

      <TwoPlayerGamesNav current="/2-player-games/privacy-policy" />
    </main>
  )
}
