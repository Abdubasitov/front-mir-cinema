import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getDateRange, getFilmsWithScreenings, getHallById } from '../data'

export default function SchedulePage() {
  const dates = getDateRange()
  const [selectedDate, setSelectedDate] = useState(dates[0].key)

  const groups = getFilmsWithScreenings(selectedDate)

  return (
    <>
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Расписание</h1>
          <p>Все сеансы на неделю</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Date tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            {dates.map(d => (
              <button
                key={d.key}
                onClick={() => setSelectedDate(d.key)}
                style={{
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '0.75rem 1.25rem',
                  borderRadius: 'var(--radius)',
                  border: `1px solid ${selectedDate === d.key ? 'var(--red)' : 'var(--dark-border)'}`,
                  background: selectedDate === d.key ? 'rgba(220,38,38,0.1)' : 'var(--dark-card)',
                  color: 'var(--white)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: '0.7rem', color: 'var(--gray)', textTransform: 'uppercase' }}>{d.dayName}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>{d.dayNum}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>{d.monthName}</span>
              </button>
            ))}
          </div>

          {groups.length > 0 ? groups.map((group, idx) => (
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
                        style={{
                          display: 'inline-flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          background: isSpecial ? 'rgba(245,197,24,0.05)' : 'var(--dark-card)',
                          border: `1px solid ${isSpecial ? 'rgba(245,197,24,0.3)' : 'var(--dark-border)'}`,
                          padding: '0.6rem 1.2rem',
                          borderRadius: 'var(--radius)',
                          transition: 'all 0.3s',
                          color: 'var(--white)',
                          textDecoration: 'none',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                        onMouseLeave={e => (e.currentTarget.style.borderColor = isSpecial ? 'rgba(245,197,24,0.3)' : 'var(--dark-border)')}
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
              {idx < groups.length - 1 && <div className="divider" />}
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}><i className="bi bi-calendar-week" /></div>
              <p>На выбранный день сеансов нет</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
