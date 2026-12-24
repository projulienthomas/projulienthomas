import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ChordsheetNav,
  pageMetadata,
  SUPPORT_EMAIL,
} from '../../../chordsheet/shared'

export const metadata: Metadata = pageMetadata({
  title: 'chordsheet Support',
  description:
    'Help, frequently asked questions, and contact details for the chordsheet iPhone app.',
  path: '/chordsheet/support',
})

const faqs = [
  {
    q: 'How do I add my own songs?',
    a: 'Paste the song text, import a ChordPro file (.cho, .chordpro, .crd, .pro or .txt), or open the file from the Files app, Mail or AirDrop and choose chordsheet. Text written with the chords on the line above the lyrics is converted automatically.',
  },
  {
    q: 'Why can’t I search for any song?',
    a: 'chordsheet doesn’t download songs from the internet: displaying the lyrics of copyrighted songs requires a paid license. The 24 built-in songs are in the public domain, with chords harmonized by us, and you can add any song you already have.',
  },
  {
    q: 'How do I change the key?',
    a: 'In the reader, use Transpose to move every chord up or down, or set the Capo: the chords are then shown as you play them with the capo on.',
  },
  {
    q: 'Can the song scroll by itself?',
    a: 'Yes. Start auto-scroll in the reader; its speed is set in Settings → Auto-scroll speed. Turn on “Keep screen awake” so the screen stays on while a song is open.',
  },
  {
    q: 'What does “Play in virtualdrum” do?',
    a: 'Each song suggests a drum groove (style, tempo and time signature). The button opens virtualdrum, our free drum machine app, on that groove and tempo. The drums keep playing in the background, so you can go back to chordsheet with the “◀ chordsheet” link at the top of the screen.',
  },
  {
    q: 'The Play button says virtualdrum isn’t installed.',
    a: 'Install virtualdrum on the same iPhone, then try again. chordsheet works without it; only the drum playback needs it.',
  },
  {
    q: 'Does the app need an internet connection?',
    a: 'No. Everything works offline. An internet connection is only needed to download app updates from the App Store.',
  },
  {
    q: 'What happens to my songs if I delete the app?',
    a: 'Your songs are stored only on your iPhone, so deleting the app deletes them. Share the songs you want to keep as ChordPro files first.',
  },
]

export default function ChordsheetSupport() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Support
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          chordsheet – Support
        </h1>
        <p className="text-muted-foreground mt-5 max-w-[38rem] text-base leading-7 text-pretty">
          Help and support information for the chordsheet iPhone app.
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
          chordsheet is a songbook for guitarists: lyrics with each chord on the
          syllable where it changes, and a suggested drum groove to play along
          with in{' '}
          <Link href="/virtualdrum" className="editorial-underline">
            virtualdrum
          </Link>
          .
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
          Need help, found a bug, or a ChordPro file that doesn’t import well?
          Contact the developer by email. When possible, include your iPhone
          model, iOS version, and a short description of the issue (attaching
          the file helps).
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

      <ChordsheetNav current="/chordsheet/support" />
    </main>
  )
}
