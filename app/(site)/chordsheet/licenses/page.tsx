import type { Metadata } from 'next'
import { ChordsheetNav, pageMetadata } from '../../../chordsheet/shared'
import {
  CHORDS_DB_TEXT,
  JETBRAINS_MONO_TEXT,
  SPACE_GROTESK_TEXT,
} from './texts'

export const metadata: Metadata = pageMetadata({
  title: 'chordsheet Licenses',
  description:
    'Credits and licenses for the fonts, chord data, songs and open-source software used in the chordsheet iPhone app.',
  path: '/chordsheet/licenses',
})

const MIT = {
  label: 'MIT License',
  href: 'https://opensource.org/license/mit',
}

const OFL = {
  label: 'SIL Open Font License 1.1',
  href: 'https://openfontlicense.org',
}

const works = [
  {
    title: 'chords-db',
    what: 'Guitar chord shapes for the chord diagrams (trimmed and re-encoded).',
    source: 'chords-db by David Rubert',
    href: 'https://github.com/tombatossals/chords-db',
    license: MIT,
    fullText: CHORDS_DB_TEXT,
  },
  {
    title: 'Space Grotesk',
    what: 'Interface and lyrics typeface.',
    source: 'Space Grotesk by the Space Grotesk Project Authors',
    href: 'https://github.com/floriankarsten/space-grotesk',
    license: OFL,
    fullText: SPACE_GROTESK_TEXT,
  },
  {
    title: 'JetBrains Mono',
    what: 'Chord names and monospaced text.',
    source: 'JetBrains Mono by the JetBrains Mono Project Authors',
    href: 'https://github.com/JetBrains/JetBrainsMono',
    license: OFL,
    fullText: JETBRAINS_MONO_TEXT,
  },
]

const software = [
  { name: 'React Native', license: 'MIT' },
  { name: 'React', license: 'MIT' },
  { name: 'Expo, Expo Router and Expo modules', license: 'MIT' },
  { name: 'Expo UI (SwiftUI)', license: 'MIT' },
  {
    name: 'React Native Reanimated, Worklets, Gesture Handler, Screens, Safe Area Context, SVG',
    license: 'MIT',
  },
  { name: 'Nitro Modules', license: 'MIT' },
  {
    name: 'React Native MMKV',
    license: 'MIT · MMKV core: BSD-3-Clause (Tencent)',
  },
  { name: 'Tailwind CSS', license: 'MIT' },
  { name: 'Uniwind', license: 'MIT' },
  { name: 'Zustand', license: 'MIT' },
]

const linkClassName = 'editorial-underline hover:text-foreground'

export default function ChordsheetLicenses() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Legal
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          Licenses · chordsheet
        </h1>
        <p className="text-muted-foreground mt-5 max-w-[38rem] text-base leading-7 text-pretty">
          Credits for the fonts, chord data, songs and open-source software that
          make chordsheet.
        </p>
      </header>

      <section
        aria-labelledby="works-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="works-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Fonts and chord data
        </h2>
        <div className="mt-6 space-y-7">
          {works.map((work) => (
            <div key={work.title}>
              <h3 className="text-base font-medium tracking-[-0.01em]">
                {work.title}
              </h3>
              <p className="text-muted-foreground mt-2 leading-7 text-pretty">
                {work.what}{' '}
                <a
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  {work.source}
                </a>
                , released under the{' '}
                <a
                  href={work.license.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  {work.license.label}
                </a>
                .
              </p>
              <details className="mt-3">
                <summary className="text-muted-foreground hover:text-foreground cursor-pointer text-sm">
                  Full license text
                </summary>
                <pre className="border-border text-muted-foreground mt-3 max-h-80 overflow-auto rounded-md border p-4 font-[family-name:var(--font-geist-mono)] text-xs leading-5 whitespace-pre-wrap">
                  {work.fullText}
                </pre>
              </details>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="songs-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="songs-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Song catalog
        </h2>
        <p className="text-muted-foreground mt-4 leading-7 text-pretty">
          The 24 songs built into the app use only lyrics in the public domain.
          The chords are our own harmonizations. The provenance of each song
          (source edition of the lyrics, origin of the tune) is recorded with
          the song in the app.
        </p>
      </section>

      <section aria-labelledby="software-heading" className="py-8 sm:py-10">
        <h2
          id="software-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Open-source software
        </h2>
        <p className="text-muted-foreground mt-4 leading-7 text-pretty">
          chordsheet is built with these open-source projects. Each is
          distributed under its own license, whose full text ships with the
          project.
        </p>
        <ul className="border-border mt-6 divide-y divide-[var(--border)] border-y text-sm">
          {software.map((item) => (
            <li key={item.name} className="flex justify-between gap-6 py-3">
              <span>{item.name}</span>
              <span className="text-muted-foreground text-right font-[family-name:var(--font-geist-mono)] text-xs leading-5">
                {item.license}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ChordsheetNav current="/chordsheet/licenses" />
    </main>
  )
}
