import type { ReactNode } from 'react'
import { RootDocument, rootMetadata, viewport } from '../root-document'

export const metadata = rootMetadata
export { viewport }

export default function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>
}
