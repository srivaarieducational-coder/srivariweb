import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft } from 'lucide-react'
import AbroadCountryDetail from '../components/AbroadCountryDetail'
import StudyCard from '../components/StudyCard'
import { useEnquiry } from '../context/EnquiryContext'
import { abroadStudiesBySlug, abroadStudiesList } from '../data/abroadStudiesData'

function AbroadStudyPage() {
  const router = useRouter()
  const slug = typeof router.query.slug === 'string' ? router.query.slug : undefined
  const { openEnquiry } = useEnquiry()

  const country = slug ? abroadStudiesBySlug[slug] : null

  // Dynamic SEO meta titles
  useEffect(() => {
    if (slug && country) {
      document.title = `${country.courseTitle} | Sri Vaari Educational Counselling`
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          `Complete guide to ${country.courseTitle} admissions, eligibility, top universities, duration, fees, salary, and career opportunities.`
        )
      }
    } else {
      document.title = 'Abroad Studies - Choose Your Favourite Destination | Sri Vaari Educational Counselling'
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Explore top global study destinations across Europe, Americas, Asia, and Oceania with Sri Vaari Educational Counselling. Discover NMC/WHO-recognized MBBS and global degree programs.'
        )
      }
    }
  }, [slug, country])

  const handleContactClick = (selectedCountry) => {
    const c = selectedCountry || country
    openEnquiry({
      initialCourse: c?.courseTitle || 'Abroad Studies',
      initialStream: 'Medical (MBBS Abroad)',
      source: `Abroad Studies: ${c?.name || 'General Inquiry'}`,
    })
  }

  // Individual Country Detail View (when slug is present in URL)
  if (slug) {
    if (!country) {
      return (
        <div className="abroad-study-page">
          <div className="container abroad-study-container abroad-not-found">
            <h2>Destination Not Found</h2>
            <p>We couldn't find a study guide for "{slug}".</p>
            <Link href="/abroad-studies" className="button button--primary">
              <ArrowLeft size={16} />
              <span>Back to All Destinations</span>
            </Link>
          </div>
        </div>
      )
    }

    return (
      <div className="abroad-study-page">
        <div className="container abroad-study-container">
          {/* Exact Reference UI Component */}
          <AbroadCountryDetail
            country={country}
            onContact={handleContactClick}
          />
        </div>
      </div>
    )
  }

  // Landing Page View (when on /abroad-studies without slug)
  return (
    <div className="abroad-landing-page abroad-destinations-landing-page">
      <div className="container abroad-study-container">
        {/* 1. Header Section matching reference theme */}
        <header className="abroad-landing__header abroad-destinations-landing__header">
          <h1 className="abroad-landing__title">
            Explore Study Abroad Destinations
          </h1>
          <p className="abroad-landing__subtitle">
            Explore recognized universities worldwide for medicine, healthcare, engineering, science, and management. Get expert guidance with admissions, visas, and scholarships.
          </p>
          {/* Dual-tone decorative accent bar */}
          <div className="abroad-landing__divider" aria-hidden="true">
            <span className="abroad-landing__divider-dark" />
            <span className="abroad-landing__divider-blue" />
          </div>
        </header>

        {/* 2. Destination Cards Grid */}
        <div className="study-cards-grid abroad-destination-cards-grid">
          {abroadStudiesList.map((item) => (
            <StudyCard
              key={item.slug}
              title={item.name}
              tagline={item.tagline}
              image={item.image}
              badge={item.flag}
              badgeAlt={`${item.name} flag`}
              to={`/abroad-studies/${item.slug}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default AbroadStudyPage
