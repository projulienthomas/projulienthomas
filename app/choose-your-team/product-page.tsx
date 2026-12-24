import Link from 'next/link'
import type { SimpleIcon } from 'simple-icons'
import { siApple, siGoogleplay } from 'simple-icons'
import type { Locale } from '@/lib/locale'
import { content } from './content'
import {
  APP_STORE_LINK,
  PLAY_STORE_LINK,
  productPaths,
  productSchemas,
} from './shared'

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

const sectionLabelClassName =
  'text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs'

function StoreLinks({
  appStore,
  playStore,
}: {
  appStore: string
  playStore: string
}) {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
      <a
        href={APP_STORE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`${storeLinkClassName} bg-foreground text-background hover:bg-foreground/85`}
      >
        <StoreIcon icon={siApple} />
        {appStore}
      </a>
      <a
        href={PLAY_STORE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`${storeLinkClassName} border-border text-foreground hover:bg-muted border`}
      >
        <StoreIcon icon={siGoogleplay} />
        {playStore}
      </a>
    </div>
  )
}

const sectionClassName = 'border-border border-b py-10 sm:py-12'

export function ProductPage({ locale }: { locale: Locale }) {
  const text = content[locale]
  const other = text.otherLanguage

  return (
    <main className="pb-16 sm:pb-24">
      {productSchemas(locale).map((schema) => (
        <script
          key={schema['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <header className="border-border border-b pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-7 gap-y-3">
          <p className={sectionLabelClassName}>{text.eyebrow}</p>
          <Link
            href={productPaths[other.locale]}
            hrefLang={other.locale}
            lang={other.locale}
            className="editorial-underline text-sm"
          >
            {other.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <h1 className="mt-5 max-w-[44rem] text-4xl leading-[1.02] font-medium tracking-[-0.05em] text-balance sm:text-6xl">
          {text.heading}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[38rem] text-lg leading-8 text-pretty">
          {text.intro}
        </p>
        <p className="text-muted-foreground mt-4 max-w-[38rem] text-base leading-7 text-pretty">
          {text.introScore}
        </p>
      </header>

      <section aria-labelledby="download-heading" className={sectionClassName}>
        <h2 id="download-heading" className={sectionLabelClassName}>
          {text.download.heading}
        </h2>
        <StoreLinks
          appStore={text.download.appStore}
          playStore={text.download.playStore}
        />
      </section>

      <section aria-labelledby="how-heading" className={sectionClassName}>
        <h2 id="how-heading" className={sectionLabelClassName}>
          {text.steps.heading}
        </h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {text.steps.items.map((step, index) => (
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

      <section aria-labelledby="features-heading" className={sectionClassName}>
        <h2 id="features-heading" className={sectionLabelClassName}>
          {text.featuresHeading}
        </h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2">
          {text.features.map((feature) => (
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

      <section aria-labelledby="players-heading" className={sectionClassName}>
        <h2 id="players-heading" className={sectionLabelClassName}>
          {text.players.heading}
        </h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-3">
          {text.players.items.map((item) => (
            <li key={item.title} className="max-w-[22rem]">
              <h3 className="text-lg font-medium tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="usecases-heading" className={sectionClassName}>
        <h2 id="usecases-heading" className={sectionLabelClassName}>
          {text.useCases.heading}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {text.useCases.items.map((item) => (
            <li
              key={item}
              className="border-border text-foreground rounded-full border px-3 py-1.5 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="faq-heading" className={sectionClassName}>
        <h2 id="faq-heading" className={sectionLabelClassName}>
          {text.faqHeading}
        </h2>
        <div className="mt-8 max-w-[42rem] space-y-8">
          {text.faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-base font-medium tracking-[-0.01em]">
                {faq.question}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="cta-heading" className={sectionClassName}>
        <h2
          id="cta-heading"
          className="max-w-[28rem] text-2xl font-medium tracking-[-0.03em] text-balance"
        >
          {text.cta.heading}
        </h2>
        <p className="text-muted-foreground mt-4 max-w-[34rem] text-sm leading-6">
          {text.cta.body}
        </p>
        <StoreLinks appStore="App Store" playStore="Google Play" />
      </section>

      <nav
        aria-label={text.resources.label}
        className="flex flex-wrap gap-x-7 gap-y-3 pt-8 text-sm"
      >
        <Link
          href="/choose-your-team/support"
          hrefLang="en"
          className="editorial-underline"
        >
          {text.resources.support} <span aria-hidden="true">→</span>
        </Link>
        <Link
          href="/choose-your-team/privacy-policy"
          hrefLang="en"
          className="editorial-underline text-muted-foreground hover:text-foreground"
        >
          {text.resources.privacy} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  )
}
