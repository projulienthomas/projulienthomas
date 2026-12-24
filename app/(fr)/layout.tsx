import type { ReactNode } from 'react'
import { RootDocument, rootMetadata, viewport } from '../root-document'

export const metadata = rootMetadata
export { viewport }

export default function FrenchLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="fr">{children}</RootDocument>
}
