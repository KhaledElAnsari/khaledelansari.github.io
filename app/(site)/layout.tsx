import type { Metadata } from 'next'
import Link from 'next/link'
import { getNavPages, site } from '@/lib/content'
import './site.css'

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const navPages = getNavPages()

  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrapper">
            <Link className="site-title" href="/">{site.title}</Link>
            <nav className="site-nav">
              {navPages.map((page) => (
                <Link key={page.slug} className="page-link" href={`/${page.slug}/`}>{page.title}</Link>
              ))}
              <a className="page-link" href="/online-cv/">Résumé</a>
              <a className="page-link" href="https://khaledelansari.blogspot.com/">Blog</a>
            </nav>
          </div>
        </header>

        <main className="page-content">
          <div className="wrapper">{children}</div>
        </main>

        <footer className="site-footer">
          <div className="wrapper">
            <h2 className="footer-heading">Contact Information</h2>
            <div className="footer-cols">
              <ul>
                <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
                <li>Telegram: <a href={`https://www.t.me/${site.telegram}`}>{site.telegram}</a></li>
              </ul>
              <ul>
                <li><a href={`https://github.com/${site.github}`}>Github</a></li>
                <li><a href={`https://stackoverflow.com/users/${site.stackoverflow}`}>Stack Overflow</a></li>
                <li><a href={`https://www.linkedin.com/in/${site.linkedin}`}>LinkedIn</a></li>
                <li><a href={`https://www.twitter.com/${site.twitter}`}>Twitter</a></li>
              </ul>
              <p>{site.description}</p>
            </div>
          </div>
        </footer>

        <script data-goatcounter="https://khaledelansari.goatcounter.com/count"
                async src="//gc.zgo.at/count.js"></script>
      </body>
    </html>
  )
}
