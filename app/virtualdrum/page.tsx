import Image from 'next/image'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import type { SimpleIcon } from 'simple-icons'
import { siApple, siGoogleplay } from 'simple-icons'
import {
  APP_STORE_LINK,
  PLAY_STORE_LINK,
  STORES_LIVE,
  sectionLabelClassName,
  VirtualdrumNav,
} from './shared'
import icon from './icon.png'

function getStoreLink(userAgent: string | null) {
  if (!userAgent) {
    return null
  }

  if (/android/i.test(userAgent)) {
    return PLAY_STORE_LINK
  }

  if (/(iphone|ipad|ipod)/i.test(userAgent)) {
    return APP_STORE_LINK
  }

  if (/macintosh.*mobile/i.test(userAgent)) {
    return APP_STORE_LINK
  }

  return null
}

function StoreIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  )
}

const storeLinkClassName =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:w-auto'

function StoreButtons({ short = false }: { short?: boolean }) {
  if (!STORES_LIVE) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <span
          aria-disabled="true"
          className={`${storeLinkClassName} border-border text-muted-foreground border`}
        >
          <StoreIcon icon={siApple} />
          App Store · coming soon
        </span>
        <span
          aria-disabled="true"
          className={`${storeLinkClassName} border-border text-muted-foreground border`}
        >
          <StoreIcon icon={siGoogleplay} />
          Google Play · coming soon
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
        <StoreIcon icon={siApple} />
        {short ? 'App Store' : 'Download on the App Store'}
      </a>
      <a
        href={PLAY_STORE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`${storeLinkClassName} border-border text-foreground hover:bg-muted border`}
      >
        <StoreIcon icon={siGoogleplay} />
        {short ? 'Google Play' : 'Get it on Google Play'}
      </a>
    </div>
  )
}

const steps = [
  {
    title: 'Pick a groove',
    body: 'Choose a style, then one of its grooves. Star the ones you play most to find them in one tap.',
  },
  {
    title: 'Set the tempo',
    body: 'Tap along with a song, nudge it with − and +, or slide to the groove’s suggested tempo.',
  },
  {
    title: 'Press play',
    body: 'An optional count-in, then the drums. Change groove while playing: the new one starts on the next bar.',
  },
]

const features = [
  {
    title: 'Real drum sounds',
    body: 'Sampled acoustic kit with several velocity layers, plus real brushes for country and jazz grooves.',
  },
  {
    title: '38 grooves, 9 styles',
    body: 'Rock, pop, blues, funk, metal, reggae, jazz, latin and country, in 4/4, 3/4, 6/8 and 12/8. Plus a plain metronome.',
  },
  {
    title: 'Tempo that feels right',
    body: 'Tap tempo, 40 to 240 BPM, and a light tick when the slider lands on the groove’s suggested tempo.',
  },
  {
    title: 'Fills and count-in',
    body: 'An automatic fill every 4 or 8 bars, and a bar of clicks before the groove starts.',
  },
  {
    title: 'Mix it to your amp',
    body: 'Master volume and a three-band equalizer (bass, middle, treble).',
  },
  {
    title: 'Offline, private, free',
    body: 'No account, no ads, no tracking. The screen can stay awake while the drums play.',
  },
]

const useCases = [
  'Guitar practice',
  'Bass practice',
  'Learning rhythm',
  'Writing riffs',
  'Blues jams',
  'Warm-ups',
]

const faqs = [
  {
    q: 'Is it free?',
    a: 'Yes — free on iPhone and Android, with no ads, no account and no tracking.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. All sounds live on your phone and the app never connects to the internet.',
  },
  {
    q: 'Can I keep playing with the screen locked?',
    a: 'On iPhone, yes: the drums keep playing with the silent switch on, in the background and with the screen locked. On Android, keep the app open; the “Keep screen awake” setting stops the screen from turning off.',
  },
  {
    q: 'Can I make my own patterns?',
    a: 'No. virtualdrum focuses on ready-to-play grooves you can start in two taps.',
  },
  {
    q: 'Une version française ?',
    a: 'L’interface est en anglais, très courte et facile à prendre en main. La fiche des stores est disponible en français.',
  },
]

export default async function VirtualdrumLanding() {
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
        <p className={`${sectionLabelClassName} mt-8`}>
          Mobile app · iOS and Android
        </p>
        <h1 className="mt-5 max-w-[44rem] text-4xl leading-[1.02] font-medium tracking-[-0.05em] text-balance sm:text-6xl">
          virtualdrum
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[38rem] text-lg leading-8 text-pretty">
          A drum machine to play along with. Pick a groove, set the tempo, press
          play and practice your guitar with a real-sounding drummer — free,
          offline, no ads.
        </p>
        <p className="text-muted-foreground mt-4 max-w-[38rem] text-base leading-7 text-pretty">
          Une boîte à rythmes avec de vrais sons de batterie pour travailler la
          guitare. Gratuite sur iPhone et Android.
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
          <StoreButtons />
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
          Pick up your guitar. Press play.
        </h2>
        <p className="text-muted-foreground mt-4 mb-6 max-w-[34rem] text-sm leading-6">
          Download virtualdrum and practice with a drummer that never gets
          tired of your favorite riff.
        </p>
        <StoreButtons short />
      </section>

      <VirtualdrumNav current="/virtualdrum" />
    </main>
  )
}
