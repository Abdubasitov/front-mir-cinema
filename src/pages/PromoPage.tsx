import { promotions } from '../data'

export default function PromoPage() {
  return (
    <>
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Акции и скидки</h1>
          <p>Специальные предложения для наших гостей</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {promotions.length > 0 ? (
            <div className="promo-grid">
              {promotions.map(promo => (
                <div key={promo.id} className="promo-card animate-up">
                  <div className="promo-badge">{promo.badge}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: '0.75rem' }}>{promo.title}</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>{promo.description}</p>
                  {promo.validity_text && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--gray)', borderTop: '1px solid var(--dark-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                      <span>⏰ {promo.validity_text}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
              <p>Акции скоро появятся</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
