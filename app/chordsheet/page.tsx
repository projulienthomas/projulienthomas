import Image from 'next/image'
import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { siApple } from 'simple-icons'
import {
  APP_STORE_LINK,
  ChordsheetNav,
  STORES_LIVE,
  sectionLabelClassName,
} from './shared'
import icon from './icon.png'

function getStoreLink(userAgent: string | null) {
  if (!userAgent) {
    return null
  }

  if (/(iphone|ipad|ipod)/i.test(userAgent)) {
    return APP_STORE_LINK
  }

  if (/macintosh.*mobile/i.test(userAgent)) {
    return APP_STORE_LINK
  }

  return null
}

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
    title: 'Pick a song',
    body: 'Open one of the 24 built-in songs, or add your own: paste the text or import a ChordPro file.',
  },
  {
    title: 'Make it yours',
    body: 'Transpose to your key, set the capo, adjust the text size and let it scroll while you play.',
  },
  {
    title: 'Add a drummer',
    body: 'Each song suggests a groove. Tap Play in virtualdrum and the drums start on the right style and tempo.',
  },
]

const features = [
  {
    title: 'Chords where they change',
    body: 'Lyrics with each chord placed on the exact syllable where it changes, so you know when to switch.',
  },
  {
    title: '24 songs built in',
    body: 'Folk songs, hymns, carols and French classics from the public domain, with chords harmonized by us.',
  },
  {
    title: 'Your own songs',
    body: 'Paste text, import ChordPro files (.cho, .chordpro, .crd, .pro, .txt) or open them from the Files app. “Chords over lyrics” text is converted.',
  },
  {
    title: 'A reader made for playing',
    body: 'Transpose, capo, text size and auto-scroll, with a diagram for every chord in the song.',
  },
  {
    title: 'A groove for every song',
    body: 'A suggested drum rhythm (style, BPM, time signature) that opens in virtualdrum in one tap.',
  },
  {
    title: 'Offline, private, free',
    body: 'No account, no ads, no tracking. Your songs stay on your iPhone.',
  },
]

const useCases = [
  'Guitar practice',
  'Campfire songs',
  'Singing along',
  'Learning chords',
  'Rehearsals',
  'Your own songbook',
]

const faqs = [
  {
    q: 'Is it free?',
    a: 'Yes — free on iPhone, with no ads, no account and no tracking.',
  },
  {
    q: 'Can I find any song in the app?',
    a: 'No. chordsheet doesn’t search the web for songs: showing the lyrics of copyrighted songs requires a paid license. The built-in catalog is public domain, and you can add any song you already have as text or a ChordPro file.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Your songs live on your phone and the app never connects to the internet.',
  },
  {
    q: 'Do I need virtualdrum?',
    a: 'No, chordsheet works on its own. virtualdrum is a free companion drum machine: install it to play along with the suggested groove.',
  },
  {
    q: 'Is there an Android version?',
    a: 'Not for now: chordsheet is built with native iOS components and runs on iPhone only.',
  },
  {
    q: 'Une version française ?',
    a: 'L’interface est en anglais, courte et facile à prendre en main. Le catalogue contient aussi des chansons françaises du domaine public.',
  },
]

export default async function ChordsheetLanding() {
  if (STORES_LIVE) {
    const requestHeaders = await headers()
    const storeLink = getStoreLink(requestHeaders.get('user-agent'))

    if (storeLink) {
      redirect(storeLink)
    }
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
          chordsheet
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[38rem] text-lg leading-8 text-pretty">
          A songbook for guitarists. Lyrics with every chord on the syllable
          where it changes, a reader made for playing, and a drum groove for
          each song — free, offline, no ads.
        </p>
        <p className="text-muted-foreground mt-4 max-w-[38rem] text-base leading-7 text-pretty">
          Un carnet de chansons pour guitaristes : paroles et accords, capo,
          transposition et rythme de batterie suggéré. Gratuit sur iPhone.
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
        aria-labelledby="companion-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="companion-heading" className={sectionLabelClassName}>
          Companion app
        </h2>
        <p className="mt-6 max-w-[38rem] leading-7 text-pretty">
          chordsheet pairs with{' '}
          <Link href="/virtualdrum" className="editorial-underline font-medium">
            virtualdrum
          </Link>
          , a free drum machine with real acoustic drum sounds. Tap{' '}
          <span className="font-medium">Play in virtualdrum</span> on a song:
          the drums start on its groove and tempo, and keep playing while you go
          back to the lyrics.
        </p>
      </section>

      <section
        aria-labelledby="usecases-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="usecases-heading" className={sectionLabelClassName}>
          Perfect for
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {useCases.map((item) => (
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
          Open the song. Play the chords.
        </h2>
        <p className="text-muted-foreground mt-4 mb-6 max-w-[34rem] text-sm leading-6">
          Download chordsheet and keep every song you play in one songbook,
          ready on your music stand.
        </p>
        <StoreButton short />
      </section>

      <ChordsheetNav current="/chordsheet" />
    </main>
  )
}
