import { config, hero } from '../data'
import { Link } from 'react-router-dom'

export default function ContactsPage() {
  return (
    <>
      {/* Hero — точно как в contacts.html */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <i className="bi bi-camera-reels-fill" /> &nbsp; Кино в сердце города
          </div>
          <h1>Твой мир <span>большого</span> кино</h1>
          <p>
            Три современных зала, VIP-сеансы, лучшие премьеры — всё это в кинотеатре
            «Мир» в самом центре Манаса.
          </p>
          <div className="hero-actions">
            <Link to="/afisha" className="btn btn-primary btn-lg">
              <i className="bi bi-ticket-perforated-fill" /> Купить билет
            </Link>
            <Link to="/schedule" className="btn btn-outline btn-lg">
              <i className="bi bi-calendar-week" /> Расписание
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">{config.stat_halls}</span>
              <span className="stat-label">Зала</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">{config.stat_seats}</span>
              <span className="stat-label">Мест</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">{config.stat_films}</span>
              <span className="stat-label">Фильмов</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">{config.stat_quality}</span>
              <span className="stat-label">Качество</span>
            </div>
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section className="section">
        <div className="container">
          <style>{`
            .contacts-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 2rem;
              margin-bottom: 3rem;
            }
            .hours-table { width: 100%; }
            .hours-row {
              display: flex;
              justify-content: space-between;
              padding: 0.6rem 0;
              border-bottom: 1px solid var(--dark-border);
              font-size: 0.9rem;
            }
            .hours-row:last-child { border-bottom: none; }
            .hours-day { color: var(--gray); }
            @media (max-width: 768px) {
              .contacts-grid { grid-template-columns: 1fr; }
            }
          `}</style>

          <div className="contacts-grid">
            {/* Левая колонка: основные данные */}
            <div>
              <div className="contact-card animate-up" style={{ marginBottom: '1rem' }}>
                <div className="contact-icon"><i className="bi bi-geo-alt-fill" /></div>
                <div>
                  <div className="contact-title">Адрес</div>
                  <div className="contact-value">{config.address}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--gray)', marginTop: '0.25rem' }}>Манас, Кыргызстан</div>
                </div>
              </div>

              <div className="contact-card animate-up" style={{ marginBottom: '1rem' }}>
                <div className="contact-icon"><i className="bi bi-telephone-fill" /></div>
                <div>
                  <div className="contact-title">Телефон</div>
                  <div className="contact-value">
                    <a href={`tel:${config.phone}`} style={{ color: 'inherit' }}>{config.phone}</a>
                  </div>
                </div>
              </div>

              <div className="contact-card animate-up" style={{ marginBottom: '1rem' }}>
                <div className="contact-icon"><i className="bi bi-envelope-fill" /></div>
                <div>
                  <div className="contact-title">Email</div>
                  <div className="contact-value">
                    <a href={`mailto:${config.email}`} style={{ color: 'inherit' }}>{config.email}</a>
                  </div>
                </div>
              </div>

              <div className="contact-card animate-up">
                <div className="contact-icon"><i className="bi bi-share-fill" /></div>
                <div>
                  <div className="contact-title">Соцсети</div>
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <a href="#" className="social-btn"><i className="bi bi-instagram" /></a>
                    <a href="#" className="social-btn"><i className="bi bi-facebook" /></a>
                    <a href="#" className="social-btn"><i className="bi bi-telegram" /></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Правая колонка: часы работы */}
            <div>
              <div className="contact-card animate-up" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div className="contact-icon"><i className="bi bi-clock-fill" /></div>
                  <div>
                    <div className="contact-title">Часы работы</div>
                    <div className="contact-value">{config.working_hours}</div>
                  </div>
                </div>

                <div className="hours-table">
                  {[
                    { day: 'Понедельник – Четверг', time: '09:00 – 01:00' },
                    { day: 'Пятница', time: '09:00 – 02:00' },
                    { day: 'Суббота', time: '10:00 – 02:00' },
                    { day: 'Воскресенье', time: '10:00 – 00:00' },
                  ].map(row => (
                    <div key={row.day} className="hours-row">
                      <span className="hours-day">{row.day}</span>
                      <span>{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Карта-заглушка */}
              <div className="map-placeholder animate-up" style={{ marginTop: '1.5rem' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(232,25,44,0.05), transparent)' }} />
                <div style={{ position: 'relative', textAlign: 'center' }}>
                  <i className="bi bi-geo-alt-fill" style={{ fontSize: '3rem', color: 'var(--red)' }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginTop: '0.5rem' }}>Кинотеатр «Мир»</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--gray)', marginTop: '0.25rem' }}>{config.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
