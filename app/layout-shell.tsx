import { Footer } from './footer'
import { Header } from './header'
import type { Locale } from '@/lib/locale'

export function LayoutShell({
  lang,
  children,
}: {
  lang: Locale
  children: React.ReactNode
}) {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        {lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}
      </a>
      <Header lang={lang} />
      <div id="main-content" tabIndex={-1} className="site-content">
        {children}
      </div>
      <Footer lang={lang} />
    </div>
  )
}
