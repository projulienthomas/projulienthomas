import type { ReactNode } from 'react'
import { appMetadata } from '../../choose-your-team/shared'

export const metadata = appMetadata

export default function ChooseYourTeamLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return children
}
