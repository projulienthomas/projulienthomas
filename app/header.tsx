import Link from 'next/link'
import { EMAIL, SOCIAL_LINKS } from './data'
import type { Locale } from '@/lib/locale'

const labels = {
  en: { home: 'Julien Thomas, home', nav: 'Primary navigation', work: 'Work' },
  fr: {
    home: 'Julien Thomas, accueil',
    nav: 'Navigation principale',
    work: 'Projets',
  },
}

export function Header({ lang }: { lang: Locale }) {
  const label = labels[lang]

  return (
    <header className="site-header editorial-grid">
      <div className="site-identity">
        <Link href="/" aria-label={label.home}>
          Julien Thomas
        </Link>
        <span aria-hidden="true">2018—2026</span>
      </div>

      <nav className="site-links" aria-label={label.nav}>
        <a href={`mailto:${EMAIL}`}>Email</a>
        {SOCIAL_LINKS.filter((social) => social.showInHeader).map((social) => (
          <a
            key={social.label}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.label}
          </a>
        ))}
      </nav>

      <div className="site-work-link">
        <Link href="/apps">Apps</Link>
        <Link href="/#work">{label.work}</Link>
      </div>
    </header>
  )
}
