import { useState, useEffect, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { config } from '../data'
import AdBanner from './AdBanner'

// Theme toggle
function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('kinomir-theme') as 'dark' | 'light') || 'dark'
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('kinomir-theme', theme)
  }, [theme])
  return { theme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }
}

interface LayoutProps { children: ReactNode }

export default function Layout({ children }: LayoutProps) {
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const isActive = (path: string) => location.pathname === path ? 'active' : ''

  return (
    <>
      <div className="bg-lines">
        {Array.from({ length: 10 }, (_, i) => <span key={i} />)}
      </div>

      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="logo">
          <div className="logo-icon"><i className="bi bi-camera-reels-fill" /></div>
          <span className="logo-text">КИН<span>О</span>МИР</span>
        </Link>

        <ul className="nav-links">
          <li><Link to="/" className={isActive('/')}>Главная</Link></li>
          <li><Link to="/afisha" className={isActive('/afisha')}>Афиша</Link></li>
          <li><Link to="/schedule" className={isActive('/schedule')}>Расписание</Link></li>
          <li><Link to="/promo" className={isActive('/promo')}>Акции</Link></li>
          <li><Link to="/contacts" className={isActive('/contacts')}>Контакты</Link></li>
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" id="themeToggle" onClick={toggle} aria-label="Переключить тему">
            <i className="bi bi-moon-fill toggle-icon toggle-icon-moon" />
            <i className="bi bi-sun-fill toggle-icon toggle-icon-sun" />
          </button>
          <Link to="/afisha" className="btn btn-primary btn-sm">
            <i className="bi bi-ticket-perforated-fill" /> Купить билет
          </Link>
          <button
            className="hamburger"
            aria-label="Меню"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : '' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : '' }} />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <Link to="/">Главная</Link>
        <Link to="/afisha">Афиша</Link>
        <Link to="/schedule">Расписание</Link>
        <Link to="/promo">Акции</Link>
        <Link to="/contacts">Контакты</Link>
        <Link to="/afisha" className="btn btn-primary mt-3 button-mobile" style={{ textAlign: 'center' }}>
          <i className="bi bi-ticket-perforated-fill" /> Купить билет
        </Link>
      </div>

      <AdBanner scrolled={scrolled} />
      <span className="ad-banner-spacer" />

      {children}

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon"><i className="bi bi-camera-reels-fill" /></div>
                <span className="logo-text">КИН<span>О</span>МИР</span>
              </div>
              <p>{config.about_text}</p>
              <div className="footer-social">
                <a href={config.instagram_url || '#'} className="social-btn"><i className="bi bi-instagram" /></a>
                <a href={config.facebook_url || '#'} className="social-btn"><i className="bi bi-facebook" /></a>
                <a href={config.telegram_url || '#'} className="social-btn"><i className="bi bi-telegram" /></a>
              </div>
            </div>

            <div className="footer-col">
              <div className="footer-title">Навигация</div>
              <ul className="footer-links">
                <li><Link to="/">Главная</Link></li>
                <li><Link to="/afisha">Афиша</Link></li>
                <li><Link to="/schedule">Расписание</Link></li>
                <li><Link to="/promo">Акции</Link></li>
                <li><Link to="/contacts">Контакты</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <div className="footer-title">Информация</div>
              <ul className="footer-links">
                <li><a href="#">О кинотеатре</a></li>
                <li><a href="#">Залы и оборудование</a></li>
                <li><a href="#">Правила посещения</a></li>
                <li><a href="#">Возврат билетов</a></li>
                <li><a href="#">Реклама в кино</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <div className="footer-title">Контакты</div>
              <ul className="footer-links">
                <li><a href="#"><i className="bi bi-geo-alt-fill" /> {config.address}</a></li>
                <li><a href={`tel:${config.phone}`}><i className="bi bi-telephone-fill" /> {config.phone}</a></li>
                <li><a href={`mailto:${config.email}`}><i className="bi bi-envelope-fill" /> {config.email}</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2025 {config.name}. Все права защищены.</span>
            <div className="flex gap-2">
              <a href="#">Политика конфиденциальности</a>
              <a href="#">Публичная оферта</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
