import type { Metadata } from 'next'
import { pageMetadata, VirtualdrumNav } from '../../../virtualdrum/shared'

export const metadata: Metadata = pageMetadata({
  title: 'virtualdrum Licenses',
  description:
    'Credits and licenses for the sounds, images and open-source software used in the virtualdrum mobile app.',
  path: '/virtualdrum/licenses',
})

const CC0 = {
  label: 'CC0 1.0 Universal (public domain)',
  href: 'https://creativecommons.org/publicdomain/zero/1.0/',
}

const assets = [
  {
    title: 'Drum kit samples',
    what: 'All drum sounds except the brushes and the metronome clicks.',
    source: 'Big Rusty Drums by Karoryfer Samples',
    href: 'https://github.com/sfzinstruments/karoryfer.big-rusty-drums',
    license: CC0,
  },
  {
    title: 'Brush samples',
    what: 'Brush hits and sweeps used by the country and jazz grooves.',
    source: 'Frankensnare by Karoryfer Samples',
    href: 'https://github.com/sfzinstruments/karoryfer.frankensnare',
    license: CC0,
  },
  {
    title: 'App icon',
    what: 'Square crop of the photo.',
    source: '“Red drum set” by Gabriel Barletta',
    href: 'https://commons.wikimedia.org/wiki/File:Red_drum_set.jpg',
    license: CC0,
  },
]

const software = [
  { name: 'React Native', license: 'MIT' },
  { name: 'Expo and Expo modules', license: 'MIT' },
  { name: 'React Native Audio API (Software Mansion)', license: 'MIT' },
  { name: 'HeroUI Native', license: 'Apache-2.0' },
  { name: 'Uniwind', license: 'MIT' },
  {
    name: 'React Native Reanimated, Worklets, Gesture Handler, Screens, SVG',
    license: 'MIT',
  },
  { name: 'Nitro Modules', license: 'MIT' },
  { name: 'React Native True Sheet', license: 'MIT' },
  { name: 'Tailwind CSS', license: 'MIT' },
  { name: 'React Native MMKV', license: 'MIT' },
  { name: 'Zustand', license: 'MIT' },
  { name: 'Lucide icons', license: 'ISC' },
]

export default function VirtualdrumLicenses() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Legal
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          Licenses · virtualdrum
        </h1>
        <p className="text-muted-foreground mt-5 max-w-[38rem] text-base leading-7 text-pretty">
          Credits for the sounds, images and open-source software that make
          virtualdrum.
        </p>
      </header>

      <section
        aria-labelledby="assets-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="assets-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Sounds and images
        </h2>
        <div className="mt-6 space-y-7">
          {assets.map((asset) => (
            <div key={asset.title}>
              <h3 className="text-base font-medium tracking-[-0.01em]">
                {asset.title}
              </h3>
              <p className="text-muted-foreground mt-2 leading-7 text-pretty">
                {asset.what}{' '}
                <a
                  href={asset.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline hover:text-foreground"
                >
                  {asset.source}
                </a>
                , released under{' '}
                <a
                  href={asset.license.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline hover:text-foreground"
                >
                  {asset.license.label}
                </a>
                .
              </p>
            </div>
          ))}
        </div>
        <p className="text-muted-foreground mt-7 text-sm leading-6 text-pretty">
          CC0 requires no attribution; these credits are given out of thanks.
          The samples were mixed, trimmed and normalized for the app. The
          metronome clicks are synthesized by the app’s own build scripts.
          Karoryfer, Big Rusty Drums and Frankensnare are names of their
          respective owners and do not endorse this app.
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
          virtualdrum is built with these open-source projects. Each is
          distributed under its own license, whose full text ships with the
          project.
        </p>
        <ul className="border-border mt-6 divide-y divide-[var(--border)] border-y text-sm">
          {software.map((item) => (
            <li key={item.name} className="flex justify-between gap-6 py-3">
              <span>{item.name}</span>
              <span className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs leading-5">
                {item.license}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <VirtualdrumNav current="/virtualdrum/licenses" />
    </main>
  )
}
