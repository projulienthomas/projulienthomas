import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SITE_NAME } from '@/lib/constants'
import { pageMetadata } from './shared'

const meta = pageMetadata({
  title: 'virtualdrum — Drum machine to play along with',
  description:
    'A simple drum machine for guitarists: real acoustic drum sounds, 38 grooves across 9 styles plus a metronome, tap tempo and fills. Works offline, no ads, no account.',
  path: '/virtualdrum',
})

export const metadata: Metadata = {
  ...meta,
  title: {
    absolute: `${meta.title} | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: 'virtualdrum',
  category: 'music',
}

export default function VirtualdrumLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return children
}
