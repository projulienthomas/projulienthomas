import type { Metadata } from 'next'
import {
  ChordsheetNav,
  pageMetadata,
  SUPPORT_EMAIL,
} from '../../../chordsheet/shared'

export const metadata: Metadata = pageMetadata({
  title: 'chordsheet Privacy Policy',
  description:
    'Privacy policy for the chordsheet iPhone app, which works offline and does not collect personal data.',
  path: '/chordsheet/privacy-policy',
})

const sections = [
  {
    id: 'summary',
    title: 'Your privacy',
    body: [
      'chordsheet respects your privacy.',
      'The app does not collect, store on a server, or share any personal data. It works entirely offline and does not use user accounts, analytics, advertising, or tracking. There is no chordsheet server: the app makes no network requests.',
    ],
  },
  {
    id: 'data',
    title: 'Data stored on your device',
    body: [
      'The songs you add, your favorites, per-song settings (transposition, capo) and reading preferences (text size, auto-scroll speed, screen and display options) are saved locally on your device. They never leave your device unless you choose to share them, and they are deleted when you delete the app.',
    ],
  },
  {
    id: 'files',
    title: 'Files and clipboard',
    body: [
      'chordsheet only reads a file when you import it or open it with the app from Files, Mail or AirDrop, and only reads the clipboard when you tap Paste to add a song. When you share a song, the iOS share sheet sends the ChordPro file to the destination you pick; chordsheet itself sends nothing.',
    ],
  },
  {
    id: 'virtualdrum',
    title: 'Opening virtualdrum',
    body: [
      'When you tap Play in virtualdrum, chordsheet opens the virtualdrum app on your device with a link containing the groove, the tempo and the song title. No lyrics or chords are passed, and nothing is sent over the internet. iOS lets chordsheet check whether virtualdrum is installed, only to show the right message.',
    ],
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: [
      'The app does not use third-party SDKs for analytics, advertising, crash reporting, or tracking. Updates are delivered by the App Store, under Apple’s own privacy policy.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    body: [
      'chordsheet is suitable for all ages and does not knowingly collect any personal information from children.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: [
      'If the app changes in a way that affects privacy, this policy will be updated accordingly.',
    ],
  },
]

export default function ChordsheetPrivacyPolicy() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Legal
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          Privacy Policy · chordsheet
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

      <ChordsheetNav current="/chordsheet/privacy-policy" />
    </main>
  )
}
