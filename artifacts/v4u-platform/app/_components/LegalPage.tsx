import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { Nav } from '../_sections/Nav';
import { Footer } from '../_sections/Footer';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lastUpdated: string;
  children: ReactNode;
};

export function LegalPage({ eyebrow, title, lastUpdated, children }: Props) {
  return (
    <div className="v4urau" style={{ minHeight: '100vh' }}>
      <div className="v4urau-aurora-bg" />
      <a href="#main" className="v4urau-skip">Direct naar inhoud</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <article className="v4urau-ed-page">
          <header className="v4urau-ed-masthead">
            <span className="v4urau-ed-masthead-item">{eyebrow}</span>
            <span className="v4urau-ed-masthead-item muted">V4U / V for Unity</span>
            <span className="v4urau-ed-masthead-item muted">Laatst bijgewerkt — {lastUpdated}</span>
          </header>

          <h1 className="v4urau-ed-headline v4urau-ed-headline-md">{title}</h1>

          <hr className="v4urau-ed-rule" />

          <div className="v4urau-ed-grid-12">
            <div className="v4urau-ed-col-4">
              <div className="v4urau-ed-aside-label">Inhoud</div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: '#3A4768', margin: 0 }}>
                Voor vragen over dit document kan je terecht bij{' '}
                <a href="mailto:info@vforunity.be" style={{ color: '#2E5BE6', textDecoration: 'underline', textUnderlineOffset: 3 }}>
                  info@vforunity.be
                </a>.
              </p>
            </div>
            <div className="v4urau-ed-col-8">
              <div className="v4urau-ed-prose">{children}</div>
            </div>
          </div>

          <hr className="v4urau-ed-rule" />

          <Link href="/" className="v4urau-ed-cta-text">
            Terug naar het platform <ArrowRight size={16} />
          </Link>

          <div className="v4urau-ed-footnote-row">
            <span>V4U / V for Unity</span>
            <span>vforunity.be</span>
            <span>info@vforunity.be</span>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
