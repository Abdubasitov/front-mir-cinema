import { useState, useCallback } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { screenings, films, halls, getHallById } from '../data'

type SeatStatus = 'free' | 'taken' | 'selected'

function generateSeats(rows: number, cols: number): SeatStatus[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.random() < 0.25 ? 'taken' : 'free')
  )
}

export default function SeatsPage() {
  const [searchParams] = useSearchParams()
  const screeningId = Number(searchParams.get('screening'))

  const screening = screenings.find(s => s.id === screeningId)
  const film = screening ? films.find(f => f.id === screening.film_id) : null
  const hall = screening ? getHallById(screening.hall_id) : null

  const [seats, setSeats] = useState<SeatStatus[][]>(() => {
    if (!hall) return []
    return generateSeats(hall.rows, hall.seats_per_row)
  })

  const [booked, setBooked] = useState(false)

  const selectedCount = seats.flat().filter(s => s === 'selected').length
  const total = selectedCount * (screening?.price || 0)

  const toggle = useCallback((r: number, c: number) => {
    setSeats(prev => {
      const next = prev.map(row => [...row])
      if (next[r][c] === 'taken') return prev
      next[r][c] = next[r][c] === 'selected' ? 'free' : 'selected'
      return next
    })
  }, [])

  if (!screening || !film || !hall) {
    return (
      <>
        <div className="page-banner">
          <div className="page-banner-content">
            <h1>Выбор мест</h1>
            <p>Выберите удобное место</p>
          </div>
        </div>
        <section className="section">
          <div className="container" style={{ maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray)' }}>
              <p>Выберите сеанс из <Link to="/schedule" style={{ color: 'var(--red)' }}>расписания</Link></p>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>{film.title}</h1>
          <p>{screening.date === 'today' ? 'Сегодня' : 'Завтра'} &nbsp;·&nbsp; {screening.time} &nbsp;·&nbsp; {hall.name}</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          {!booked ? (
            <>
              {/* Screen */}
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <div style={{
                  background: 'linear-gradient(180deg, rgba(220,38,38,0.5) 0%, transparent 100%)',
                  height: '40px',
                  borderRadius: '50%',
                  margin: '0 5rem 0.5rem',
                  border: '2px solid rgba(220,38,38,0.5)',
                }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--gray)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>ЭКРАН</span>
              </div>

              {/* Seat grid */}
              <div id="seat-grid" style={{ marginBottom: '2rem' }}>
                {seats.map((row, ri) => (
                  <div key={ri} style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginBottom: '0.4rem', alignItems: 'center' }}>
                    <span style={{ width: '1.5rem', fontSize: '0.7rem', color: 'var(--gray)', textAlign: 'right', flexShrink: 0 }}>{ri + 1}</span>
                    {row.map((status, ci) => (
                      <button
                        key={ci}
                        onClick={() => toggle(ri, ci)}
                        title={`Ряд ${ri + 1}, место ${ci + 1}`}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '4px',
                          border: `1px solid ${status === 'selected' ? 'var(--red)' : status === 'taken' ? 'rgba(100,100,100,0.5)' : 'var(--dark-border)'}`,
                          background: status === 'selected'
                            ? 'rgba(220,38,38,0.7)'
                            : status === 'taken'
                            ? 'rgba(100,100,100,0.3)'
                            : 'var(--dark-card)',
                          cursor: status === 'taken' ? 'not-allowed' : 'pointer',
                          transition: 'all 0.15s',
                          fontSize: '0.6rem',
                          color: 'var(--gray)',
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem', fontSize: '0.8rem', color: 'var(--gray)', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }} />
                  Свободно
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'rgba(220,38,38,0.7)', border: '1px solid var(--red)' }} />
                  Выбрано
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'rgba(100,100,100,0.3)', border: '1px solid rgba(100,100,100,0.5)' }} />
                  Занято
                </div>
              </div>

              {/* Booking panel */}
              {selectedCount > 0 && (
                <div style={{
                  background: 'var(--dark-card)',
                  border: '1px solid var(--dark-border)',
                  borderRadius: 'var(--radius)',
                  padding: '1.5rem',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>Выбрано мест: {selectedCount}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginTop: '0.25rem' }}>
                        Итого: {total} сом
                      </div>
                    </div>
                    <button className="btn btn-primary" onClick={() => setBooked(true)}>
                      Перейти к оплате →
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Успешное бронирование */
            <div className="ticket">
              <div className="ticket-header">
                <h3>🎟️ Билет оформлен!</h3>
              </div>
              <div className="ticket-body">
                {[
                  ['Фильм', film.title],
                  ['Дата', screening.date === 'today' ? 'Сегодня' : 'Завтра'],
                  ['Время', screening.time],
                  ['Зал', hall.name],
                  ['Мест', String(selectedCount)],
                  ['Сумма', `${total} сом`],
                ].map(([label, value]) => (
                  <div key={label} className="ticket-row">
                    <span className="ticket-label">{label}</span>
                    <span className="ticket-value">{value}</span>
                  </div>
                ))}
                <div className="ticket-qr">
                  <div className="qr-placeholder">📱</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>QR-код для входа</p>
                </div>
              </div>
              <div style={{ padding: '1rem', textAlign: 'center' }}>
                <Link to="/" className="btn btn-primary">На главную</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
