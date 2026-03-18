import { useRef, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { films, promotions, config, hero, getFilmsWithScreenings, getHallById, halls } from '../data'

export default function HomePage() {
  const filmsNow = films.filter(f => f.status === 'now')
  const filmsSoon = films.filter(f => f.status === 'soon')
  const todayGroups = getFilmsWithScreenings('today')

  const carouselRef = useRef<HTMLDivElement>(null)
  const [showPrev, setShowPrev] = useState(false)
  const [showNext, setShowNext] = useState(true)
  const navigate = useNavigate()

  // drag scroll
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const STEP = 276

    const updateBtns = () => {
      setShowPrev(el.scrollLeft > 0)
      setShowNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 1)
    }
    el.addEventListener('scroll', updateBtns, { passive: true })
    updateBtns()

    let isDown = false, startX = 0, scrollLeft = 0, moved = false
    const onDown = (e: MouseEvent) => {
      isDown = true; moved = false
      el.classList.add('grabbing')
      startX = e.pageX - el.offsetLeft
      scrollLeft = el.scrollLeft
    }
    const onLeave = () => { isDown = false; el.classList.remove('grabbing') }
    const onUp = () => { isDown = false; el.classList.remove('grabbing') }
    const onMove = (e: MouseEvent) => {
      if (!isDown) return
      e.preventDefault(); moved = true
      el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX) * 1.2
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      e.preventDefault()
      el.scrollBy({ left: e.deltaY > 0 ? STEP : -STEP, behavior: 'smooth' })
    }

    el.addEventListener('mousedown', onDown)
    el.addEventListener('mouseleave', onLeave)
    el.addEventListener('mouseup', onUp)
    el.addEventListener('mousemove', onMove)
    el.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      el.removeEventListener('scroll', updateBtns)
      el.removeEventListener('mousedown', onDown)
      el.removeEventListener('mouseleave', onLeave)
      el.removeEventListener('mouseup', onUp)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('wheel', onWheel)
    }
  }, [])

  const scroll = (dir: number) => {
    carouselRef.current?.scrollBy({ left: dir * 276, behavior: 'smooth' })
  }

  return (
    <>
      {/* КАРУСЕЛЬ */}
      {(filmsNow.length > 0 || filmsSoon.length > 0) && (
        <section className="carousel-section" style={{ background: 'var(--dark)', paddingTop: '2rem', paddingBottom: '0.5rem' }}>
          <div className="carousel-header" style={{ padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', maxWidth: '1200px', marginLeft: 'auto', marginRight: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <span className="carousel-scroll-hint" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--gray)', opacity: 0.6 }}>
                <i className="bi bi-hand-index" /> листайте
              </span>
              <Link to="/afisha" className="btn btn-ghost btn-sm">Все фильмы →</Link>
            </div>
          </div>

          <div className="carousel-wrapper" style={{ position: 'relative' }}>
            <button
              className={`carousel-nav-btn prev${!showPrev ? ' hidden' : ''}`}
              onClick={() => scroll(-1)}
            >&#8249;</button>

            <div
              ref={carouselRef}
              className="carousel-track-container"
              style={{ overflowX: 'auto', overflowY: 'visible', scrollbarWidth: 'none', cursor: 'grab', padding: '0.5rem 2rem 1.5rem', WebkitOverflowScrolling: 'touch' }}
            >
              <div className="carousel-track" style={{ display: 'flex', gap: '1rem', width: 'max-content' }}>
                {filmsNow.map(film => (
                  <div
                    key={film.id}
                    className="carousel-item"
                    style={{ flex: '0 0 260px', cursor: 'pointer', position: 'relative', transition: 'transform 0.3s' }}
                    onClick={() => navigate(`/film/${film.slug}`)}
                  >
                    <div style={{ position: 'relative' }}>
                      <img
                        className="carousel-poster"
                        src={film.poster}
                        alt={film.title}
                        draggable={false}
                        style={{ width: '260px', height: '350px', objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--dark-border)', display: 'block' }}
                      />
                      <span className="carousel-item-badge" style={{ position: 'absolute', top: '10px', left: '10px', background: 'var(--red)', color: '#fff', fontSize: '0.6rem', fontWeight: 700, padding: '3px 8px', borderRadius: '5px', textTransform: 'uppercase' }}>В прокате</span>
                      <span className="carousel-item-age" style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.75)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, padding: '3px 7px', borderRadius: '5px', border: '1px solid rgba(255,255,255,0.15)' }}>{film.age_rating}</span>
                      <div className="carousel-item-play" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px', background: 'rgba(0,0,0,0.35)' }}>
                        <i className="bi bi-play-fill" style={{ fontSize: '3rem', color: 'white' }} />
                      </div>
                    </div>
                    <div style={{ marginTop: '0.7rem' }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--white)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '260px' }}>{film.title}</div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--gray)', marginTop: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '260px' }}>{film.genres}</div>
                    </div>
                  </div>
                ))}
                {filmsSoon.map(film => (
                  <div
                    key={film.id}
                    className="carousel-item"
                    style={{ flex: '0 0 260px', cursor: 'pointer', position: 'relative', transition: 'transform 0.3s' }}
                    onClick={() => navigate(`/film/${film.slug}`)}
                  >
                    <div style={{ position: 'relative' }}>
                      <img
                        className="carousel-poster"
                        src={film.poster}
                        alt={film.title}
                        draggable={false}
                        style={{ width: '260px', height: '350px', objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--dark-border)', display: 'block' }}
                      />
                      <span className="carousel-item-badge soon" style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(245,197,24,0.92)', color: '#000', fontSize: '0.6rem', fontWeight: 700, padding: '3px 8px', borderRadius: '5px', textTransform: 'uppercase' }}>Скоро</span>
                      <span className="carousel-item-age" style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.75)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, padding: '3px 7px', borderRadius: '5px', border: '1px solid rgba(255,255,255,0.15)' }}>{film.age_rating}</span>
                    </div>
                    <div style={{ marginTop: '0.7rem' }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--white)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '260px' }}>{film.title}</div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--gray)', marginTop: '3px' }}>
                        {film.release_date ? `📅 ${film.release_date}` : film.genres}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              className={`carousel-nav-btn next${!showNext ? ' hidden' : ''}`}
              onClick={() => scroll(1)}
            >&#8250;</button>
          </div>

          <div className="container">
            <div className="carousel-info-bar">
              <i className="bi bi-info-circle-fill" style={{ color: 'var(--red-dark)', fontSize: '1.2rem', flexShrink: 0 }} />
              <span>Билеты продаются в кинотеатр, находящийся в Манасе</span>
            </div>
          </div>
        </section>
      )}

      {/* СЕАНСЫ СЕГОДНЯ */}
      <section className="section" style={{ paddingTop: '3rem' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Сегодня в кино</h2>
            <Link to="/schedule" className="btn btn-ghost btn-sm">Все сеансы →</Link>
          </div>

          {todayGroups.length > 0 ? todayGroups.map((group, idx) => (
            <div key={group.film.id}>
              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '1rem', marginBottom: '1rem' }}>
                  <img
                    src={group.film.poster}
                    alt={group.film.title}
                    style={{ width: '200px', height: '280px', borderRadius: '6px', objectFit: 'cover', border: '1px solid var(--dark-border)' }}
                  />
                  <div>
                    <Link to={`/film/${group.film.slug}`} style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                      {group.film.title}
                    </Link>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray)', marginTop: '0.4rem' }}>
                      {group.film.genres} &nbsp;·&nbsp; {group.film.duration} &nbsp;·&nbsp; {group.film.age_rating}
                      {group.film.is_3d && <>&nbsp;·&nbsp; <span className="tag tag-gold" style={{ fontSize: '0.65rem' }}>3D</span></>}
                      {group.film.is_vip && <>&nbsp;·&nbsp; <span className="tag tag-red" style={{ fontSize: '0.65rem' }}>VIP</span></>}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {group.screenings.map(sc => {
                    const hall = getHallById(sc.hall_id)
                    const isSpecial = hall?.type === 'vip' || hall?.type === '3d'
                    return (
                      <Link
                        key={sc.id}
                        to={`/seats?screening=${sc.id}`}
                        className={`screening-time-btn${isSpecial ? ' screening-time-btn--gold' : ''}`}
                      >
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>{sc.time}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>
                          {hall?.name}{hall?.type === '3d' ? ' · 3D' : ''} &nbsp; {sc.price} сом
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
              {idx < todayGroups.length - 1 && <div className="divider" />}
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}><i className="bi bi-camera-reels-fill" /></div>
              <p>На сегодня сеансы не запланированы.</p>
              <Link to="/schedule" className="btn btn-outline btn-sm" style={{ marginTop: '1rem' }}>Посмотреть расписание</Link>
            </div>
          )}
        </div>
      </section>

      {/* СЕЙЧАС В ПРОКАТЕ */}
      {filmsNow.length > 0 && (
        <section className="section" style={{ background: 'rgba(24, 24, 24, 0.5)' }}>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Сейчас в прокате</h2>
              <Link to="/afisha" className="btn btn-ghost btn-sm">Все фильмы →</Link>
            </div>
            <div className="films-grid">
              {filmsNow.map(film => (
                <div key={film.id} className="film-card animate-up">
                  <div className="film-card-poster">
                    <img src={film.poster} alt={film.title} />
                    <span className="film-card-age">{film.age_rating}</span>
                    <span className="film-card-status status-now">В прокате</span>
                    <div className="film-card-overlay">
                      <Link to="/afisha" className="btn btn-primary btn-sm">Купить билет</Link>
                    </div>
                  </div>
                  <div className="film-card-body">
                    <div className="film-card-title"><Link to={`/film/${film.slug}`}>{film.title}</Link></div>
                    <div className="film-card-genre">{film.genres}</div>
                    <div className="film-card-meta">
                      <span>⏱ {film.duration}</span>
                      <span>{film.language}</span>
                    </div>
                    <Link to={`/film/${film.slug}`} className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Расписание</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* СКОРО В ПРОКАТЕ */}
      {filmsSoon.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Скоро в прокате</h2>
              <Link to="/afisha?status=soon" className="btn btn-ghost btn-sm">Все премьеры →</Link>
            </div>
            <div className="films-grid">
              {filmsSoon.map(film => (
                <div key={film.id} className="film-card animate-up">
                  <div className="film-card-poster">
                    <img src={film.poster} alt={film.title} />
                    <span className="film-card-age">{film.age_rating}</span>
                    <span className="film-card-status status-soon">Скоро</span>
                  </div>
                  <div className="film-card-body">
                    <Link to={`/film/${film.slug}`} className="film-card-title">{film.title}</Link>
                    <div className="film-card-genre">{film.genres}</div>
                    <div className="film-card-meta">
                      <span>⏱ {film.duration}</span>
                      {film.release_date && <span><i className="bi bi-calendar3" /> {film.release_date}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* АКЦИИ */}
      {promotions.length > 0 && (
        <section className="section" style={{ background: 'rgba(24, 24, 24, 0.5)' }}>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Акции и скидки</h2>
              <Link to="/promo" className="btn btn-ghost btn-sm">Все акции →</Link>
            </div>
            <div className="promo-grid">
              {promotions.map(promo => (
                <div key={promo.id} className="promo-card animate-up">
                  <div className="promo-badge">{promo.badge}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>{promo.title}</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '0.9rem', marginBottom: '1rem' }}>{promo.description}</p>
                  {promo.validity_text && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>
                      <span>⏰ {promo.validity_text}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* КОНТАКТЫ */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="section-title">Как нас найти</h2>
          </div>
          <div className="grid-3">
            <div className="contact-card animate-up">
              <div className="contact-icon"><i className="bi bi-geo-alt-fill" /></div>
              <div>
                <div className="contact-title">Адрес</div>
                <div className="contact-value">{config.address}</div>
              </div>
            </div>
            <div className="contact-card animate-up">
              <div className="contact-icon"><i className="bi bi-telephone-fill" /></div>
              <div>
                <div className="contact-title">Телефон</div>
                <div className="contact-value">{config.phone}</div>
              </div>
            </div>
            <div className="contact-card animate-up">
              <div className="contact-icon"><i className="bi bi-clock-fill" /></div>
              <div>
                <div className="contact-title">Режим работы</div>
                <div className="contact-value">{config.working_hours}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
