import { Sparkles } from 'lucide-react'
import Link from 'next/link'
import { scrollToContact } from '../utils/scrollToContact'

function CTASection({
  eyebrow = 'Take the next step',
  title,
  description,
  primaryLabel = 'Talk to an expert',
  secondaryLabel = 'Explore colleges',
  primaryTo = '/#contact',
  secondaryTo = '/colleges',
  onPrimaryClick,
  onSecondaryClick,
  className = '',
}) {
  const handlePrimary = (e) => {
    if (onPrimaryClick) {
      onPrimaryClick(e)
    } else if (primaryTo === '/contact' || primaryTo === '/#contact') {
      scrollToContact(e)
    }
  }

  const handleSecondary = (e) => {
    if (onSecondaryClick) {
      onSecondaryClick(e)
    } else if (secondaryTo === '/contact' || secondaryTo === '/#contact') {
      scrollToContact(e)
    }
  }

  return (
    <section className={`cta-section ${className}`.trim()}>
      <div className="container cta-section__content">
        <div className="cta-section__text">
          {eyebrow && (
            <span className="eyebrow cta-section__eyebrow">
              <Sparkles size={14} className="cta-section__icon" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          {title && <h2 className="cta-section__title">{title}</h2>}
          {description && <p className="cta-section__desc">{description}</p>}
        </div>

        <div className="cta-section__actions">
          {primaryTo ? (
            <Link
              className="button button--primary cta-section__primary-btn"
              href={primaryTo}
              onClick={handlePrimary}
            >
              <span>{primaryLabel}</span>
            </Link>
          ) : (
            <button
              type="button"
              className="button button--primary cta-section__primary-btn"
              onClick={handlePrimary}
            >
              <span>{primaryLabel}</span>
            </button>
          )}

          {secondaryLabel && (
            secondaryTo ? (
              <Link
                className="button button--secondary cta-section__secondary-btn"
                href={secondaryTo}
                onClick={handleSecondary}
              >
                <span>{secondaryLabel}</span>
              </Link>
            ) : (
              <button
                type="button"
                className="button button--secondary cta-section__secondary-btn"
                onClick={handleSecondary}
              >
                <span>{secondaryLabel}</span>
              </button>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default CTASection
