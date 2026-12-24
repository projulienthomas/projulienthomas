import type { Metadata } from 'next'
import {
  pageMetadata,
  SUPPORT_EMAIL,
  VirtualdrumNav,
} from '../../../virtualdrum/shared'

export const metadata: Metadata = pageMetadata({
  title: 'virtualdrum Support',
  description:
    'Help, frequently asked questions, and contact details for the virtualdrum mobile app.',
  path: '/virtualdrum/support',
})

const faqs = [
  {
    q: 'I can’t hear anything.',
    a: 'Turn up the volume with the side buttons and check the Master slider in the app. On iPhone, virtualdrum plays even when the silent switch is on.',
  },
  {
    q: 'Does it keep playing when I lock the screen?',
    a: 'On iPhone, yes: the drums keep playing in the background and with the screen locked. On Android, playback stops when the app leaves the screen; turn on “Keep screen awake” in Settings so the screen stays on while you play.',
  },
  {
    q: 'How do I change the tempo?',
    a: 'Use the − and + buttons (hold to repeat), tap the BPM number to show the slider, or tap the TAP button in time with the music. Each groove has a suggested tempo, marked on the slider, and the phone gives a light tick when you reach it (if Haptics is on in Settings).',
  },
  {
    q: 'How do I find a groove quickly?',
    a: 'Open the pattern list and pick a style tab. Tap the star next to a groove to add it to the favorites tab.',
  },
  {
    q: 'What do Count-in and Fills do?',
    a: 'Count-in plays one bar of clicks before the groove starts (two bars in 6/8). Fills adds a short drum fill every 4 or 8 bars. Both are in Settings.',
  },
  {
    q: 'Does the app need an internet connection?',
    a: 'No. Everything works offline. An internet connection is only needed to download app updates from the App Store or Google Play.',
  },
]

export default function VirtualdrumSupport() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Support
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          virtualdrum – Support
        </h1>
        <p className="text-muted-foreground mt-5 max-w-[38rem] text-base leading-7 text-pretty">
          Help and support information for the virtualdrum mobile app.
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
          virtualdrum is a drum machine to play along with: pick a groove, set
          the tempo and practice with real acoustic drum sounds.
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
          Need help, found a bug, or want a groove that isn’t there yet? Contact
          the developer by email. When possible, include your device model, iOS
          or Android version, and a short description of the issue.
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

      <VirtualdrumNav current="/virtualdrum/support" />
    </main>
  )
}
