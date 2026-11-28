import {
  Building,
  Compass,
  FileCheck2,
  GraduationCap,
  MapPin,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import CollegeCard from '../components/CollegeCard'
import EmptyState from '../components/EmptyState'
import {
  engineeringColleges,
  engineeringLocationTabs,
  medicalColleges,
  medicalRegionTabs,
} from '../data/collegesData'
import { distanceUniversities } from '../data/distanceEducationData'

const regionIcons = {
  Tamilnadu: Building,
  Puducherry: Compass,
  Karnataka: GraduationCap,
}

// Location tabs for Engineering with 'All Locations' option
const enggLocationTabs = [
  { key: 'all', label: 'All Locations', count: engineeringColleges.length },
  ...engineeringLocationTabs.map((t) => ({
    ...t,
    count: engineeringColleges.filter((c) => c.location === t.key).length,
  })),
]

// Region tabs for Medical with 'All Regions' option
const medRegionTabs = [
  { key: 'all', label: 'All Regions', count: medicalColleges.length },
  ...medicalRegionTabs,
]

function CollegesPage() {
  const router = useRouter()
  const [activeStream, setActiveStream] = useState('all') // 'all' | 'engineering' | 'medical'
  const [activeEnggLocation, setActiveEnggLocation] = useState('all')
  const [activeMedicalRegion, setActiveMedicalRegion] = useState('all')

  useEffect(() => {
    if (!router.isReady) return
    const stream = typeof router.query.stream === 'string' ? router.query.stream : null
    const region = typeof router.query.region === 'string' ? router.query.region : null
    const locationParam =
      (typeof router.query.location === 'string' ? router.query.location : null) ||
      (typeof router.query.city === 'string' ? router.query.city : null)

    if (stream === 'medical') {
      setActiveStream('medical')
      if (region && ['Tamilnadu', 'Puducherry', 'Karnataka'].includes(region)) {
        setActiveMedicalRegion(region)
      } else {
        setActiveMedicalRegion('all')
      }
    } else if (stream === 'engineering') {
      setActiveStream('engineering')
      if (locationParam) {
        const found = engineeringLocationTabs.find(
          (t) => t.key.toLowerCase() === locationParam.toLowerCase()
        )
        setActiveEnggLocation(found ? found.key : 'all')
      } else {
        setActiveEnggLocation('all')
      }
    } else if (stream === 'distance') {
      setActiveStream('distance')
    } else {
      // Default landing page mode: All Colleges (Engineering, Medical & Distance)
      setActiveStream('all')
      setActiveEnggLocation('all')
      setActiveMedicalRegion('all')
    }

    // Scroll smoothly to top on navigation change
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [router.isReady, router.query])

  const handleEnggLocationClick = (locationKey) => {
    setActiveEnggLocation(locationKey)
  }

  const handleRegionClick = (regionKey) => {
    setActiveMedicalRegion(regionKey)
  }

  // Filter engineering colleges by active location
  const filteredEnggColleges = useMemo(() => {
    if (activeEnggLocation === 'all') {
      return engineeringColleges
    }
    return engineeringColleges.filter((c) => c.location === activeEnggLocation)
  }, [activeEnggLocation])

  // Filter medical colleges by active region
  const displayedMedicalColleges = useMemo(() => {
    if (activeMedicalRegion === 'all') {
      return medicalColleges
    }
    return medicalColleges.filter((c) => c.region === activeMedicalRegion)
  }, [activeMedicalRegion])

  return (
    <main className="colleges-page">
      {/* 1. HERO HEADER */}
      <header className="page-hero colleges-hero">
        <div className="container colleges-hero__container">
          <div className="colleges-hero__eyebrow page-hero-eyebrow">
            <span className="colleges-hero__eyebrow-line" aria-hidden="true" />
            <span>COLLEGE GUIDANCE</span>
          </div>

          <h1 className="page-hero__title colleges-hero__title page-hero-title">
            Find the Right <br />
            <span className="text-highlight">Medical, Engineering &amp; Distance</span> College.
          </h1>

          <p className="page-hero__lead colleges-hero__lead page-hero-lead">
            Explore leading medical, engineering, and UGC-DEB approved distance education universities across Tamil Nadu, Puducherry, Karnataka, and accredited institutions for your future.
          </p>

          <div className="colleges-hero__features page-hero-features">
            <div className="colleges-hero__feature-item">
              <div className="colleges-hero__feature-icon">
                <GraduationCap size={16} aria-hidden="true" />
              </div>
              <span className="colleges-hero__feature-text">
                Verified
                <br />
                Colleges
              </span>
            </div>

            <div className="colleges-hero__feature-divider" aria-hidden="true" />

            <div className="colleges-hero__feature-item">
              <div className="colleges-hero__feature-icon">
                <FileCheck2 size={16} aria-hidden="true" />
              </div>
              <span className="colleges-hero__feature-text">
                Updated
                <br />
                Information
              </span>
            </div>

            <div className="colleges-hero__feature-divider" aria-hidden="true" />

            <div className="colleges-hero__feature-item">
              <div className="colleges-hero__feature-icon">
                <Users size={16} aria-hidden="true" />
              </div>
              <span className="colleges-hero__feature-text">
                Personalized
                <br />
                Guidance
              </span>
            </div>

            <div className="colleges-hero__feature-divider" aria-hidden="true" />

            <div className="colleges-hero__feature-item">
              <div className="colleges-hero__feature-icon">
                <TrendingUp size={16} aria-hidden="true" />
              </div>
              <span className="colleges-hero__feature-text">
                Brighter
                <br />
                Futures
              </span>
            </div>
          </div>
        </div>
      </header>

      <nav className="colleges-quick-nav" aria-label="Jump to college types">
        <div className="container colleges-quick-nav__inner">
          <a className="colleges-quick-nav__link" href="#engineering-colleges">
            <GraduationCap size={17} aria-hidden="true" />
            <span>Engineering</span>
          </a>
          <a className="colleges-quick-nav__link" href="#medical-colleges">
            <Building size={17} aria-hidden="true" />
            <span>Medical</span>
          </a>
          <a className="colleges-quick-nav__link" href="#distance-universities">
            <Compass size={17} aria-hidden="true" />
            <span>Distance Education</span>
          </a>
        </div>
      </nav>


      {/* 3. SHOWCASE SECTIONS */}
      <div className="colleges-content-section">
        <div className="container">
          <div className="colleges-stream-content">

            {/* ================= 1. ENGINEERING COLLEGES SECTION ================= */}
            {(activeStream === 'all' || activeStream === 'engineering') && (
              <section id="engineering-colleges" className="colleges-stream-section" aria-labelledby="heading-engg-colleges">
                <div className="colleges-stream-section__header">
                  <h2 id="heading-engg-colleges" className="colleges-stream-section__title">
                    <span>Engineering Colleges</span>
                  </h2>

                  {/* Secondary Location Filter Tabs */}
                  <div className="colleges-filter-pills" role="tablist" aria-label="Filter Engineering Colleges by Location">
                    {enggLocationTabs.map((tab) => {
                      const isActive = activeEnggLocation === tab.key
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`colleges-filter-pill ${isActive ? 'colleges-filter-pill--active' : ''}`}
                          onClick={() => handleEnggLocationClick(tab.key)}
                        >
                          <MapPin size={13} aria-hidden="true" className="colleges-filter-pill__icon" />
                          <span>{tab.label}</span>
                          <span className="colleges-filter-pill__count">{tab.count}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* College Cards Grid */}
                {filteredEnggColleges.length > 0 ? (
                  <div className="colleges-cards-grid" key={`engg-${activeEnggLocation}`}>
                    {filteredEnggColleges.map((college) => (
                      <CollegeCard
                        key={college.id}
                        name={college.name}
                        image={college.image}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No engineering colleges found"
                    description="No engineering colleges found for this location."
                  />
                )}
              </section>
            )}

            {/* SEPARATOR BETWEEN STREAMS ON LANDING PAGE */}
            {activeStream === 'all' && (
              <div className="colleges-landing-divider" aria-hidden="true" />
            )}

            {/* ================= 2. MEDICAL COLLEGES SECTION ================= */}
            {(activeStream === 'all' || activeStream === 'medical') && (
              <section id="medical-colleges" className="colleges-stream-section colleges-stream-section--medical" aria-labelledby="heading-med-colleges">
                <div className="colleges-stream-section__header">
                  <h2 id="heading-med-colleges" className="colleges-stream-section__title">
                    <span>Medical Colleges</span>
                  </h2>

                  {/* Secondary Region Filter Tabs */}
                  <div className="colleges-filter-pills" role="tablist" aria-label="Filter Medical Colleges by Region">
                    {medRegionTabs.map((tab) => {
                      const isActive = activeMedicalRegion === tab.key
                      const TabIcon = regionIcons[tab.key] || Building
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`colleges-filter-pill ${isActive ? 'colleges-filter-pill--active' : ''}`}
                          onClick={() => handleRegionClick(tab.key)}
                        >
                          <TabIcon size={13} aria-hidden="true" className="colleges-filter-pill__icon" />
                          <span>{tab.label}</span>
                          <span className="colleges-filter-pill__count">{tab.count}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* College Cards Grid */}
                {displayedMedicalColleges.length > 0 ? (
                  <div className="colleges-cards-grid" key={`med-${activeMedicalRegion}`}>
                    {displayedMedicalColleges.map((college) => (
                      <CollegeCard
                        key={college.id}
                        name={college.name}
                        image={college.image}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No medical colleges found"
                    description="No medical colleges found for this region."
                  />
                )}
              </section>
            )}

            {/* ================= 3. DISTANCE EDUCATION UNIVERSITIES SECTION ================= */}
            {activeStream === 'all' && (
              <div className="colleges-landing-divider" aria-hidden="true" />
            )}

            {(activeStream === 'all' || activeStream === 'distance') && (
              <section id="distance-universities" className="colleges-stream-section" aria-labelledby="heading-distance-universities">
                <div className="colleges-stream-section__header">
                  <div className="colleges-stream-section__title-group">
                    <div className="colleges-stream-section__icon-wrap colleges-stream-section__icon-wrap--engineering">
                      <GraduationCap size={20} aria-hidden="true" />
                    </div>
                    <div className="colleges-stream-section__text-col">
                      <h2 id="heading-distance-universities" className="colleges-stream-section__title">
                        <span>Distance Education Universities</span>
                        <span className="colleges-stream-section__count-badge">
                          {distanceUniversities.length} Universities
                        </span>
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="colleges-cards-grid" key="distance-universities">
                  {distanceUniversities.map((college) => (
                    <CollegeCard
                      key={college.id}
                      name={college.name}
                      image={college.image}
                      onClick={() => router.push(`/distance-education/${college.id}`)}
                    />
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>
      </div>
    </main>
  )
}

export default CollegesPage
