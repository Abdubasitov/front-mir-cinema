import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { films } from '../data'

const genres = ['Фантастика', 'Боевик', 'Драма', 'Комедия', 'Триллер', 'Хоррор', 'История']

export default function AfishaPage() {
  const [searchParams] = useSearchParams()
  const statusFilter = searchParams.get('status') || 'all'
  const genreFilter = searchParams.get('genre') || ''

  const filtered = films.filter(f => {
    const statusOk = statusFilter === 'all' || f.status === statusFilter
    const genreOk = !genreFilter || f.genres.toLowerCase().includes(genreFilter.toLowerCase())
    return statusOk && genreOk
  })

  return (
    <>
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Афиша</h1>
          <p>Все фильмы в прокате и скоро</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to="/afisha?status=all" className={`btn ${statusFilter === 'all' ? 'btn-primary' : 'btn-outline'} btn-sm`}>Все</Link>
              <Link to="/afisha?status=now" className={`btn ${statusFilter === 'now' ? 'btn-primary' : 'btn-outline'} btn-sm`}>В прокате</Link>
              <Link to="/afisha?status=soon" className={`btn ${statusFilter === 'soon' ? 'btn-primary' : 'btn-outline'} btn-sm`}>Скоро</Link>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Link to={`/afisha?status=${statusFilter}`} className={`btn ${!genreFilter ? 'btn-ghost' : 'btn-outline'} btn-sm`}>Все жанры</Link>
              {genres.map(g => (
                <Link
                  key={g}
                  to={`/afisha?status=${statusFilter}&genre=${g}`}
                  className={`btn ${genreFilter === g ? 'btn-ghost' : 'btn-outline'} btn-sm`}
                >{g}</Link>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="films-grid">
              {filtered.map(film => (
                <div key={film.id} className="film-card animate-up">
                  <div className="film-card-poster">
                    <img src={film.poster} alt={film.title} />
                    <span className="film-card-age">{film.age_rating}</span>
                    <span className={`film-card-status ${film.status === 'now' ? 'status-now' : 'status-soon'}`}>
                      {film.status === 'now' ? 'В прокате' : 'Скоро'}
                    </span>
                    {film.status === 'now' && (
                      <div className="film-card-overlay">
                        <Link to={`/film/${film.slug}`} className="btn btn-primary btn-sm">Купить билет</Link>
                      </div>
                    )}
                  </div>
                  <div className="film-card-body">
                    <div className="film-card-title">{film.title}</div>
                    <div className="film-card-genre">{film.genres}</div>
                    <div className="film-card-meta">
                      <span>⏱ {film.duration}</span>
                      {film.status === 'now'
                        ? <span>{film.language}</span>
                        : film.release_date && <span><i className="bi bi-calendar3" /> {film.release_date}</span>
                      }
                    </div>
                    {film.status === 'now' && (
                      <Link to={`/film/${film.slug}`} className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Расписание</Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}><i className="bi bi-camera-reels-fill" /></div>
              <p>Фильмы не найдены</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
