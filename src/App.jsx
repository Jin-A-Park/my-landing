import { useEffect, useState } from 'react'
import { landingContent } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light')
  const {
    brand,
    navigation,
    themeToggle,
    hero,
    needs,
    recommendations,
    faq,
    waitlist,
    cafes,
    news,
    footer,
  } = landingContent

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={brand.homeLabel}>
            <span className="brand-mark" aria-hidden="true">
              {brand.mark}
            </span>
            <span>{brand.name}</span>
          </a>
          <nav className="main-nav" aria-label={navigation.label}>
            {navigation.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? themeToggle.lightLabel : themeToggle.darkLabel}
            aria-pressed={theme === 'dark'}
            onClick={() =>
              setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
            }
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <a className="header-cta" href="#waitlist">
            {hero.button}
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero-description">{hero.description}</p>
            <a className="button button-primary" href="#waitlist">
              {hero.button}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="owner-link" href="#for-cafes">
              {hero.ownerLink}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="sun-shape" />
            <div className="hero-sticker">{hero.art.sticker}</div>
            <div className="coffee-card">
              <span className="coffee-card-label">{hero.art.cardLabel}</span>
              <span className="coffee-cup">{hero.art.cup}</span>
              <span className="coffee-card-note">{hero.art.cardNote}</span>
            </div>
            <span className="floating-bean bean-one" />
            <span className="floating-bean bean-two" />
            <span className="floating-bean bean-three" />
          </div>
        </section>

        <section className="content-section needs-section" id="find-cafe">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{needs.eyebrow}</p>
              <h2>{needs.title}</h2>
              <p>{needs.description}</p>
            </div>
            <div className="card-grid">
              {needs.cards.map((card, index) => (
                <article className="need-card" key={card.title}>
                  <span className={`card-icon card-icon-${index + 1}`} aria-hidden="true">
                    {card.icon}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section recommendation-section" id="how-it-works">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{recommendations.eyebrow}</p>
              <h2>{recommendations.title}</h2>
              <p>{recommendations.description}</p>
            </div>
            <div className="recommendation-grid">
              {recommendations.cards.map((card, index) => (
                <article className="recommendation-card" key={card.title}>
                  <span className={`step-number step-number-${index + 1}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="recommendation-icon" aria-hidden="true">
                    {card.icon}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id="faq">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{faq.eyebrow}</p>
              <h2>{faq.title}</h2>
            </div>
            <div className="faq-list">
              {faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist content={waitlist} />

        <section className="owner-section" id="for-cafes">
          <div className="owner-inner section-wrap">
            <div className="owner-illustration" aria-hidden="true">
              <span className="owner-sparkle">✳</span>
              <span className="owner-cup">{cafes.art.cup}</span>
              <span className="owner-heart">♥</span>
            </div>
            <div className="owner-copy">
              <p className="eyebrow">{cafes.eyebrow}</p>
              <h2>{cafes.title}</h2>
              <p>{cafes.description}</p>
              <a className="button button-light" href="#news">
                {cafes.button}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="news-section section-wrap" id="news">
          <div className="news-card">
            <span className="news-mark" aria-hidden="true">
              {brand.mark}
            </span>
            <p className="eyebrow">{news.eyebrow}</p>
            <h2>{news.title}</h2>
            <p className="news-description">{news.description}</p>
            <a className="button button-primary" href="#waitlist">
              {news.button}
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner section-wrap">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              {brand.mark}
            </span>
            <span>{brand.name}</span>
          </a>
          <p>{footer.note}</p>
          <span>{footer.copyright}</span>
        </div>
      </footer>
    </>
  )
}

export default App
