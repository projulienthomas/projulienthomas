import type { Metadata } from 'next'
import {
  pageMetadata,
  SUPPORT_EMAIL,
  VirtualdrumNav,
} from '../../../virtualdrum/shared'

export const metadata: Metadata = pageMetadata({
  title: 'virtualdrum Privacy Policy',
  description:
    'Privacy policy for the virtualdrum mobile app, which works offline and does not collect personal data.',
  path: '/virtualdrum/privacy-policy',
})

const sections = [
  {
    id: 'summary',
    title: 'Your privacy',
    body: [
      'virtualdrum respects your privacy.',
      'The app does not collect, store on a server, or share any personal data. It works entirely offline and does not use user accounts, analytics, advertising, or tracking.',
    ],
  },
  {
    id: 'data',
    title: 'Data stored on your device',
    body: [
      'Your settings (tempo, selected pattern, favorites, volume, equalizer, count-in, fills, screen and haptics preferences) are saved locally on your device so the app opens the way you left it. They never leave your device and are deleted when you delete the app.',
    ],
  },
  {
    id: 'microphone',
    title: 'Microphone',
    body: [
      'virtualdrum does not record audio and never asks for microphone access. The audio engine it is built on includes microphone support, which is why iOS lists a microphone description for the app, but the app never turns it on. Sound is generated on your device and played through its speaker or headphones; nothing is captured or sent anywhere.',
    ],
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: [
      'The app does not use third-party SDKs for analytics, advertising, crash reporting, or tracking, and makes no network requests. Updates are delivered by the App Store or Google Play, under Apple’s and Google’s own privacy policies.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    body: [
      'virtualdrum is suitable for all ages and does not knowingly collect any personal information from children.',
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

export default function VirtualdrumPrivacyPolicy() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Legal
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          Privacy Policy · virtualdrum
        </h1>
        <p className="text-muted-foreground mt-5 text-sm">
          Last updated: <time dateTime="2026-11">November 2026</time>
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

      <VirtualdrumNav current="/virtualdrum/privacy-policy" />
    </main>
  )
}
