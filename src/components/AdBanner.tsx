import { useEffect, useState } from 'react'

export interface Ad {
  id: number
  title: string
  description: string
  image_url: string
  link_url: string
  link_text: string
  bg_color: string
  active: boolean
}

const DEFAULT_ADS: Ad[] = [
  {
    id: 1,
    title: '🍿 Бар «КиноМир» — скидка 15%',
    description: 'Попкорн, напитки и снеки по специальной цене при покупке билета онлайн.',
    image_url: '',
    link_url: '#',
    link_text: 'Подробнее',
    bg_color: 'linear-gradient(90deg, #1a0010 0%, #3d0020 50%, #1a0010 100%)',
    active: true,
  },
]

export default function AdBanner({ scrolled }: { scrolled?: boolean }) {
  const [ads, setAds] = useState<Ad[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const load = () => {
      try {
        const stored = localStorage.getItem('kinomir_ads')
        const parsed: Ad[] = stored ? JSON.parse(stored) : DEFAULT_ADS
        setAds(parsed.filter(a => a.active))
      } catch {
        setAds(DEFAULT_ADS.filter(a => a.active))
      }
    }
    load()
    // Обновляем при изменении localStorage из другой вкладки (администратор)
    window.addEventListener('storage', load)
    return () => window.removeEventListener('storage', load)
  }, [])

  useEffect(() => {
    if (ads.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex(i => (i + 1) % ads.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [ads.length])

  if (ads.length === 0) return null

  const ad = ads[currentIndex]
  const navbarH = scrolled ? 60 : 70

  return (
    <div className="ad-banner" style={{ background: ad.bg_color || 'linear-gradient(90deg,#1a0010,#3d0020,#1a0010)', top: navbarH }}>
      <div className="ad-banner__inner">
        {ad.image_url && (
          <img src={ad.image_url} alt="" className="ad-banner__img" />
        )}
        <div className="ad-banner__text">
          <span className="ad-banner__label">Реклама</span>
          <strong className="ad-banner__title">{ad.title}</strong>
          {ad.description && (
            <span className="ad-banner__desc">{ad.description}</span>
          )}
        </div>
        {ad.link_url && ad.link_url !== '#' ? (
          <a href={ad.link_url} target="_blank" rel="noopener noreferrer" className="ad-banner__btn">
            {ad.link_text || 'Подробнее'}
          </a>
        ) : ad.link_text ? (
          <span className="ad-banner__btn ad-banner__btn--plain">{ad.link_text}</span>
        ) : null}
        {ads.length > 1 && (
          <div className="ad-banner__dots">
            {ads.map((_, i) => (
              <button
                key={i}
                className={`ad-banner__dot${i === currentIndex ? ' active' : ''}`}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Реклама ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}