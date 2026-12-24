import type { Metadata } from 'next'
import { WEBSITE_URL } from '@/lib/constants'
import type { Locale } from '@/lib/locale'
import { content } from './content'

export const APP_NAME = 'Choose Your Team'
export const APP_STORE_LINK = 'https://apps.apple.com/app/id6756816697'
export const PLAY_STORE_LINK =
  'https://play.google.com/store/apps/details?id=com.doncarlos.chooseyourteam'

/** The App Store and older links point to /choose-your-team, which stays French. */
export const productPaths: Record<Locale, string> = {
  fr: '/choose-your-team',
  en: '/choose-your-team/en',
}

/** hreflang for both versions. Visitors who read neither language get English. */
export const languageAlternates = {
  ...productPaths,
  'x-default': productPaths.en,
}

/** Smart banners and app links, for every page about the app. */
export const appMetadata: Metadata = {
  applicationName: APP_NAME,
  category: 'games',
  other: {
    'apple-itunes-app': 'app-id=6756816697',
    'google-play-app': 'app-id=com.doncarlos.chooseyourteam',
    'al:ios:url': 'chooseyourteam://',
    'al:ios:app_store_id': '6756816697',
    'al:ios:app_name': APP_NAME,
    'al:android:url': 'chooseyourteam://',
    'al:android:package': 'com.doncarlos.chooseyourteam',
    'al:android:app_name': APP_NAME,
    'al:web:should_fallback': 'true',
  },
}

const openGraphLocales: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' }

export function productMetadata(locale: Locale): Metadata {
  const { title, description, imageAlt } = content[locale].meta
  const path = productPaths[locale]
  const image = {
    url: `${path}/opengraph-image`,
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: imageAlt,
  }

  return {
    ...appMetadata,
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: languageAlternates },
    openGraph: {
      type: 'website',
      url: path,
      siteName: APP_NAME,
      locale: openGraphLocales[locale],
      alternateLocale: [openGraphLocales[locale === 'fr' ? 'en' : 'fr']],
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

/** Built from the same text the page shows, so the two cannot drift apart. */
export function productSchemas(locale: Locale) {
  const { meta, features, faqs } = content[locale]
  const url = `${WEBSITE_URL}${productPaths[locale]}`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: APP_NAME,
      applicationCategory: 'GameApplication',
      operatingSystem: 'iOS, Android',
      inLanguage: ['fr', 'en'],
      description: meta.description,
      url,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      downloadUrl: [APP_STORE_LINK, PLAY_STORE_LINK],
      installUrl: [APP_STORE_LINK, PLAY_STORE_LINK],
      author: { '@type': 'Person', name: 'Julien Thomas', url: WEBSITE_URL },
      featureList: features.map((feature) => feature.title),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: locale,
      url,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ]
}
