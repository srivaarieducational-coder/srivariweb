import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEnquiry } from '../context/EnquiryContext'
import {
  abroadStudiesMenu,
  collegesMenu,
  domesticStudiesMenu,
} from '../data/navigationData'
import Logo from './Logo'

function MobileDrawer({ isOpen, onClose }) {
  const { openEnquiry } = useEnquiry()
  const [mobileAccordion, setMobileAccordion] = useState(null) // 'domestic' | 'abroad' | 'colleges' | null
  const [mounted, setMounted] = useState(false)
  const router = useRouter()
  const isHomePage = router.pathname === '/'

  useEffect(() => {
    setMounted(true)
  }, [])

  // Close accordion when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setMobileAccordion(null)
    }
  }, [isOpen, router.pathname])

  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [isOpen])

  const toggleAccordion = (name) => {
    setMobileAccordion((prev) => (prev === name ? null : name))
  }

  if (!mounted) return null

  return createPortal(
    <>
      {isOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        className={`mobile-drawer ${isOpen ? 'mobile-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="mobile-drawer__content">
          {/* Header with Sri Vaari Educational Groups Logo and Close Button */}
          <div className="mobile-drawer__header">
            <Logo onNavigate={onClose} />
            <button
              type="button"
              className="mobile-drawer__close-btn"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mobile-drawer__nav" aria-label="Mobile menu links">
            {/* 1. HOME */}
            <Link
              href="/"
              className={`mobile-drawer__link ${isHomePage ? 'mobile-drawer__link--active' : ''}`}
              onClick={() => {
                onClose()
                if (isHomePage) window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <span>HOME</span>
            </Link>

            {/* 2. DOMESTIC STUDIES (+ accordion button) */}
            <div className="mobile-drawer__accordion-group mobile-drawer__accordion-group--split">
              <div className="mobile-drawer__accordion-header-row">
                <Link
                  href="/domestic-studies"
                  className={`mobile-drawer__link mobile-drawer__link--split ${
                    router.pathname.startsWith('/domestic-studies') ? 'mobile-drawer__link--active' : ''
                  }`}
                  onClick={onClose}
                >
                  <span>DOMESTIC STUDIES</span>
                </Link>
                <button
                  type="button"
                  className="mobile-drawer__accordion-toggle-btn"
                  onClick={() => toggleAccordion('domestic')}
                  aria-expanded={mobileAccordion === 'domestic'}
                  aria-label="Toggle Domestic Studies courses"
                >
                  <span
                    className={`mobile-drawer__accordion-toggle-symbol ${
                      mobileAccordion === 'domestic' ? 'mobile-drawer__accordion-toggle-symbol--active' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {mobileAccordion === 'domestic' ? '−' : '+'}
                  </span>
                </button>
              </div>

              {mobileAccordion === 'domestic' && (
                <div className="mobile-drawer__accordion-body">
                  {domesticStudiesMenu.map((group, idx) => (
                    <div key={idx} className="mobile-drawer__accordion-subgroup">
                      <div className="mobile-drawer__subgroup-title">{group.title}</div>
                      {group.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.path}
                          className="mobile-drawer__subitem"
                          onClick={onClose}
                        >
                          <img
                            src={item.icon}
                            alt=""
                            className="mega-menu__icon-img"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'
                            }}
                          />
                          <span>{item.name}</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. ABROAD STUDIES (+ accordion button) */}
            <div className="mobile-drawer__accordion-group mobile-drawer__accordion-group--split">
              <div className="mobile-drawer__accordion-header-row">
                <Link
                  href="/abroad-studies"
                  className={`mobile-drawer__link mobile-drawer__link--split ${
                    router.pathname.startsWith('/abroad-studies') ? 'mobile-drawer__link--active' : ''
                  }`}
                  onClick={onClose}
                >
                  <span>ABROAD STUDIES</span>
                </Link>
                <button
                  type="button"
                  className="mobile-drawer__accordion-toggle-btn"
                  onClick={() => toggleAccordion('abroad')}
                  aria-expanded={mobileAccordion === 'abroad'}
                  aria-label="Toggle Abroad Studies destinations"
                >
                  <span
                    className={`mobile-drawer__accordion-toggle-symbol ${
                      mobileAccordion === 'abroad' ? 'mobile-drawer__accordion-toggle-symbol--active' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {mobileAccordion === 'abroad' ? '−' : '+'}
                  </span>
                </button>
              </div>

              {mobileAccordion === 'abroad' && (
                <div className="mobile-drawer__accordion-body">
                  {abroadStudiesMenu.map((group, idx) => (
                    <div key={idx} className="mobile-drawer__accordion-subgroup">
                      <div className="mobile-drawer__subgroup-title">{group.title}</div>
                      {group.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.path}
                          className="mobile-drawer__subitem"
                          onClick={onClose}
                        >
                          <img
                            src={item.flag}
                            alt=""
                            className="mega-menu__flag-img"
                            onError={(e) => {
                              if (item.name === 'TAJIKISTAN' && !e.currentTarget.dataset.fallback) {
                                e.currentTarget.dataset.fallback = 'true'
                                e.currentTarget.src = 'https://flagcdn.com/w320/tj.png'
                              } else {
                                e.currentTarget.style.display = 'none'
                              }
                            }}
                          />
                          <span>{item.name}</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 4. COLLEGE & UNIVERSITIES (+ accordion button) */}
            <div className="mobile-drawer__accordion-group mobile-drawer__accordion-group--split">
              <div className="mobile-drawer__accordion-header-row">
                <Link
                  href="/colleges"
                  className={`mobile-drawer__link mobile-drawer__link--split ${
                    router.pathname.startsWith('/colleges') ? 'mobile-drawer__link--active' : ''
                  }`}
                  onClick={onClose}
                >
                  <span>COLLEGE & UNIVERSITIES</span>
                </Link>
                <button
                  type="button"
                  className="mobile-drawer__accordion-toggle-btn"
                  onClick={() => toggleAccordion('colleges')}
                  aria-expanded={mobileAccordion === 'colleges'}
                  aria-label="Toggle College & Universities filters"
                >
                  <span
                    className={`mobile-drawer__accordion-toggle-symbol ${
                      mobileAccordion === 'colleges' ? 'mobile-drawer__accordion-toggle-symbol--active' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {mobileAccordion === 'colleges' ? '−' : '+'}
                  </span>
                </button>
              </div>

              {mobileAccordion === 'colleges' && (
                <div className="mobile-drawer__accordion-body">
                  <div className="mobile-drawer__accordion-subgroup">
                    <div className="mobile-drawer__subgroup-title">Select Stream</div>
                    {collegesMenu.map((item) => (
                      <Link
                        key={item.name}
                        href={item.path}
                        className="mobile-drawer__subitem"
                        onClick={onClose}
                      >
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="mega-menu__flag-img"
                        />
                        <span>{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 5. COURSES FOR 10TH, 11TH & 12TH */}
            <Link
              href="/school-courses"
              className={`mobile-drawer__link ${
                router.pathname.startsWith('/school-courses') ||
                router.pathname.startsWith('/courses-for-10th-11th-12th')
                  ? 'mobile-drawer__link--active'
                  : ''
              }`}
              onClick={onClose}
            >
              <span>COURSES FOR 10TH, 11TH &amp; 12TH</span>
            </Link>

            {/* 7. ABOUT */}
            <Link
              href="/about"
              className={`mobile-drawer__link ${router.pathname === '/about' ? 'mobile-drawer__link--active' : ''}`}
              onClick={onClose}
            >
              <span>ABOUT</span>
            </Link>

            {/* 8. CONTACT */}
            <Link
              href="/contact"
              className={`mobile-drawer__link ${router.pathname === '/contact' ? 'mobile-drawer__link--active' : ''}`}
              onClick={onClose}
            >
              <span>CONTACT</span>
            </Link>

            {/* 9. TERMS & CONDITIONS */}
            <Link
              href="/terms-and-conditions"
              className={`mobile-drawer__link ${router.pathname === '/terms-and-conditions' || router.pathname === '/terms' ? 'mobile-drawer__link--active' : ''}`}
              onClick={onClose}
            >
              <span>TERMS &amp; CONDITIONS</span>
            </Link>
          </nav>

          {/* Drawer Footer CTA */}
          <div className="mobile-drawer__footer" style={{ padding: '1.25rem 1.5rem', marginTop: 'auto' }}>
            <button
              type="button"
              className="button button--primary nav__enquiry-btn blink-subtle"
              style={{
                width: '100%',
                padding: '0.85rem 1.25rem',
                fontSize: '0.88rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onClick={() => {
                onClose()
                openEnquiry()
              }}
            >
              ENQUIRY NOW
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  )
}

export default MobileDrawer
