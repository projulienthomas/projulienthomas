import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'
import { languageAlternates, productPaths } from './choose-your-team/shared'

const routes: Array<{
  path: string
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>
  priority: number
  languages?: Record<string, string>
}> = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  {
    path: '/blog/handle-sanity-content-with-a-nextjs-website-ssr',
    changeFrequency: 'yearly',
    priority: 0.7,
  },
  {
    path: '/blog/one-destination-plateform-laax-success-story',
    changeFrequency: 'yearly',
    priority: 0.8,
  },
  {
    path: '/blog/one-destination-plateform-laax-success-story/what-i-learned-and-tech-stack',
    changeFrequency: 'yearly',
    priority: 0.6,
  },
  {
    path: '/blog/one-destination-plateform-laax-success-story/what-the-data-says',
    changeFrequency: 'yearly',
    priority: 0.6,
  },
  {
    path: productPaths.fr,
    changeFrequency: 'weekly',
    priority: 0.9,
    languages: languageAlternates,
  },
  {
    path: productPaths.en,
    changeFrequency: 'weekly',
    priority: 0.9,
    languages: languageAlternates,
  },
  { path: '/jt-company', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/apps', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/virtualdrum', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/virtualdrum/support', changeFrequency: 'monthly', priority: 0.4 },
  {
    path: '/virtualdrum/privacy-policy',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  { path: '/virtualdrum/licenses', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/chordsheet', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/chordsheet/support', changeFrequency: 'monthly', priority: 0.4 },
  {
    path: '/chordsheet/privacy-policy',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  { path: '/chordsheet/licenses', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/2-player-games', changeFrequency: 'monthly', priority: 0.8 },
  {
    path: '/2-player-games/support',
    changeFrequency: 'monthly',
    priority: 0.4,
  },
  {
    path: '/2-player-games/privacy-policy',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    path: '/choose-your-team/privacy-policy',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    path: '/choose-your-team/support',
    changeFrequency: 'monthly',
    priority: 0.4,
  },
]

const absoluteUrl = (path: string) => new URL(path, WEBSITE_URL).toString()

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority, languages }) => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
    ...(languages && {
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languages).map(([lang, url]) => [
            lang,
            absoluteUrl(url),
          ]),
        ),
      },
    }),
  }))
}
