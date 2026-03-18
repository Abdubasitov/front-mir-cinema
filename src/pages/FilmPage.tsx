import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { films, getDateRange, getHallById, screenings } from '../data'

// ─── Утилита: YouTube/Vimeo URL → embed URL ──────────────────────────────────
function getEmbedUrl(url: string): string | null {
	if (!url) return null
	const ytShort = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)
	const ytLong  = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/)
	const ytEmbed = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/)
	const ytId = (ytShort || ytLong || ytEmbed)?.[1]
	if (ytId) return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`
	const vimeo = url.match(/vimeo\.com\/(\d+)/)
	if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`
	return null
}

// ─── Полноэкранный модал трейлера ────────────────────────────────────────────
function TrailerModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
	const embedUrl = getEmbedUrl(url)

	return (
		<div
			onClick={e => { if (e.target === e.currentTarget) onClose() }}
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 9999,
				background: 'rgba(0,0,0,0.95)',
				backdropFilter: 'blur(14px)',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				padding: '1.5rem',
				animation: 'tfadeIn .22s ease',
			}}
		>
			<style>{`@keyframes tfadeIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}`}</style>

			{/* Header bar */}
			<div style={{
				width: '100%',
				maxWidth: '960px',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'space-between',
				marginBottom: '1rem',
			}}>
				<div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
					<span style={{ color: 'var(--red)', fontSize: '1.2rem' }}>▶</span>
					<span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: 'white' }}>
						{title} — Трейлер
					</span>
				</div>
				<button
					onClick={onClose}
					aria-label="Закрыть"
					style={{
						background: 'rgba(255,255,255,0.08)',
						border: '1px solid rgba(255,255,255,0.15)',
						color: 'white',
						width: '38px',
						height: '38px',
						borderRadius: '8px',
						cursor: 'pointer',
						fontSize: '1rem',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						transition: 'background 0.15s',
						fontFamily: 'inherit',
					}}
					onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.16)')}
					onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
				>
					✕
				</button>
			</div>

			{/* Video player */}
			<div style={{
				width: '100%',
				maxWidth: '960px',
				aspectRatio: '16 / 9',
				borderRadius: '12px',
				overflow: 'hidden',
				background: '#000',
				boxShadow: '0 0 80px rgba(220,38,38,0.25), 0 0 140px rgba(0,0,0,0.9)',
			}}>
				{embedUrl ? (
					<iframe
						src={embedUrl}
						title={`Трейлер: ${title}`}
						allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
						allowFullScreen
						style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
					/>
				) : (
					<div style={{
						width: '100%',
						height: '100%',
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '1rem',
						color: 'rgba(255,255,255,0.45)',
					}}>
						<span style={{ fontSize: '3rem' }}>▶</span>
						<p style={{ fontSize: '0.9rem' }}>Не удалось встроить видео</p>
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn-primary"
						>
							Открыть в новой вкладке ↗
						</a>
					</div>
				)}
			</div>

			<p style={{ marginTop: '0.75rem', fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)' }}>
				Кликните за пределами видео или нажмите ✕ чтобы закрыть
			</p>
		</div>
	)
}

// ─── Страница фильма ──────────────────────────────────────────────────────────
export default function FilmPage() {
	const { slug } = useParams()
	const film = films.find(f => f.slug === slug)
	const dates = getDateRange()
	const [selectedDate, setSelectedDate] = useState(dates[0].key)
	const [trailerOpen, setTrailerOpen] = useState(false)

	if (!film) {
		return (
			<div style={{ textAlign: 'center', padding: '6rem', color: 'var(--gray)' }}>
				<div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
					<i className="bi bi-camera-reels-fill" />
				</div>
				<h2>Фильм не найден</h2>
				<Link to="/afisha" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
					← К афише
				</Link>
			</div>
		)
	}

	const filmScreenings = screenings.filter(
		s => s.film_id === film.id && s.date === selectedDate,
	)

	// trailer — опциональное поле в data/index.ts
	const trailerUrl: string | undefined = (film as any).trailer
	const hasTrailer = !!trailerUrl
	const canEmbed   = hasTrailer && !!getEmbedUrl(trailerUrl!)

	return (
		<>
			<div className="page-banner">
				<div className="page-banner-content">
					<h1>{film.title}</h1>
					<p>
						{film.genres}&nbsp;·&nbsp;{film.duration}&nbsp;·&nbsp;{film.age_rating}
					</p>
				</div>
			</div>

			<section className="section">
				<div className="container">
					<div className="breadcrumb">
						<Link to="/">Главная</Link>
						<span>›</span>
						<Link to="/afisha">Афиша</Link>
						<span>›</span>
						<span>{film.title}</span>
					</div>

					{/* Layout */}
					<div className="grid-2" style={{ marginBottom: '3rem' }}>

						{/* ── ПОСТЕР ── */}
						<div style={{ position: 'relative' }}>
							<img
								src={film.poster}
								alt={film.title}
								style={{
									width: '100%',
									maxWidth: '400px',
									borderRadius: 'var(--radius-lg)',
									border: '1px solid var(--dark-border)',
									display: 'block',
								}}
							/>

							{/* Hover-оверлей с иконкой Play на постере */}
							{hasTrailer && (
								<button
									onClick={() => setTrailerOpen(true)}
									aria-label="Смотреть трейлер"
									style={{
										position: 'absolute',
										top: 0,
										left: 0,
										width: '100%',
										maxWidth: '400px',
										height: '100%',
										background: 'transparent',
										border: 'none',
										borderRadius: 'var(--radius-lg)',
										cursor: 'pointer',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										transition: 'background 0.2s',
									}}
									onMouseEnter={e => {
										e.currentTarget.style.background = 'rgba(0,0,0,0.5)'
										const ic = e.currentTarget.querySelector<HTMLSpanElement>('.poster-play')
										if (ic) ic.style.opacity = '1'
									}}
									onMouseLeave={e => {
										e.currentTarget.style.background = 'transparent'
										const ic = e.currentTarget.querySelector<HTMLSpanElement>('.poster-play')
										if (ic) ic.style.opacity = '0'
									}}
								>
									<span
										className="poster-play"
										style={{
											opacity: 0,
											transition: 'opacity 0.2s',
											width: '72px',
											height: '72px',
											borderRadius: '50%',
											background: 'rgba(220,38,38,0.9)',
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
											fontSize: '2rem',
											boxShadow: '0 4px 28px rgba(220,38,38,0.6)',
											paddingLeft: '4px', // визуальный центр у ▶
										}}
									>
										▶
									</span>
								</button>
							)}
						</div>

						{/* ── ИНФОРМАЦИЯ ── */}
						<div>
							<h1
								style={{
									fontFamily: 'var(--font-display)',
									fontSize: 'clamp(1.8rem,4vw,3rem)',
									marginBottom: '1rem',
								}}
							>
								{film.title}
							</h1>

							<div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
								<div style={{ display: 'flex', gap: '2rem' }}>
									<div>
										<div className="contact-title">Жанр</div>
										<div>{film.genres}</div>
									</div>
									<div>
										<div className="contact-title">Возраст</div>
										<div>{film.age_rating}</div>
									</div>
								</div>
								<div style={{ display: 'flex', gap: '2rem' }}>
									<div>
										<div className="contact-title">Длительность</div>
										<div>{film.duration}</div>
									</div>
									<div>
										<div className="contact-title">Язык</div>
										<div>{film.language}</div>
									</div>
								</div>
								<div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
									{film.is_3d && <span className="tag tag-gold">3D</span>}
									{film.is_vip && <span className="tag tag-red">VIP</span>}
									<span className={`tag ${film.status === 'now' ? 'tag-green' : 'tag-gold'}`}>
										{film.status === 'now' ? 'В прокате' : 'Скоро'}
									</span>
									{hasTrailer && (
										<span className="tag tag-red">▶ Трейлер</span>
									)}
								</div>
							</div>

							<p style={{ color: 'var(--gray)', fontFamily: 'var(--font-body)', lineHeight: 1.7, marginBottom: '2rem' }}>
								{film.description}
							</p>

							{/* ── КНОПКА ТРЕЙЛЕРА (всегда первая после описания) ── */}
							{canEmbed ? (
								<button
									onClick={() => setTrailerOpen(true)}
									className="btn btn-primary btn-lg"
									style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}
								>
									<span style={{
										width: '28px', height: '28px', borderRadius: '50%',
										background: 'rgba(255,255,255,0.22)',
										display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
										fontSize: '0.7rem', paddingLeft: '2px', flexShrink: 0,
									}}>▶</span>
									Смотреть трейлер
								</button>
							) : hasTrailer ? (
								<a
									href={trailerUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn-primary btn-lg"
									style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}
								>
									<span style={{
										width: '28px', height: '28px', borderRadius: '50%',
										background: 'rgba(255,255,255,0.22)',
										display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
										fontSize: '0.7rem', paddingLeft: '2px', flexShrink: 0,
									}}>▶</span>
									Смотреть трейлер
								</a>
							) : (
								film.status === 'now' && (
									<Link to="/schedule" className="btn btn-primary btn-lg">
										🎟 Купить билет
									</Link>
								)
							)}
						</div>
					</div>

					{/* ── РАСПИСАНИЕ ── */}
					{film.status === 'now' && (
						<>
							<h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
								Расписание сеансов
							</h2>

							{/* Date tabs */}
							<div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
								{dates.map(d => (
									<button
										key={d.key}
										onClick={() => setSelectedDate(d.key)}
										style={{
											flexShrink: 0,
											display: 'flex',
											flexDirection: 'column',
											alignItems: 'center',
											padding: '0.6rem 1rem',
											borderRadius: 'var(--radius)',
											border: `1px solid ${selectedDate === d.key ? 'var(--red)' : 'var(--dark-border)'}`,
											background: selectedDate === d.key ? 'rgba(220,38,38,0.1)' : 'var(--dark-card)',
											color: 'var(--white)',
											cursor: 'pointer',
											fontFamily: 'inherit',
										}}
									>
										<span style={{ fontSize: '0.65rem', color: 'var(--gray)', textTransform: 'uppercase' }}>
											{d.dayName}
										</span>
										<span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
											{d.dayNum}
										</span>
										<span style={{ fontSize: '0.65rem', color: 'var(--gray)' }}>
											{d.monthName}
										</span>
									</button>
								))}
							</div>

							{filmScreenings.length > 0 ? (
								<div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
									{filmScreenings.map(sc => {
										const hall = getHallById(sc.hall_id)
										const isSpecial = hall?.type === 'vip' || hall?.type === '3d'
										return (
											<Link
												key={sc.id}
												to={`/seats?screening=${sc.id}`}
												className={`screening-time-btn${isSpecial ? ' screening-time-btn--gold' : ''}`}
											>
												<span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
													{sc.time}
												</span>
												<span style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>
													{hall?.name}{hall?.type === '3d' ? ' · 3D' : ''}&nbsp;{sc.price} сом
												</span>
											</Link>
										)
									})}
								</div>
							) : (
								<p style={{ color: 'var(--gray)' }}>На этот день сеансов нет</p>
							)}
						</>
					)}
				</div>
			</section>

			{/* ── ТРЕЙЛЕР МОДАЛ ── */}
			{trailerOpen && trailerUrl && (
				<TrailerModal
					url={trailerUrl}
					title={film.title}
					onClose={() => setTrailerOpen(false)}
				/>
			)}
		</>
	)
}
