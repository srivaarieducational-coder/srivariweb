import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  GraduationCap,
  Globe2,
  Heart,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Users,
  CalendarDays,
} from 'lucide-react'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import BenefitSlider from '../components/BenefitSlider'
import HeroImageCard from '../components/HeroImageCard'
import EnquiryForm from '../components/EnquiryForm'
import { useEnquiry } from '../context/EnquiryContext'
import SectionHeading from '../components/SectionHeading'
import StatCounter from '../components/StatCounter'
import TestimonialSlider from '../components/TestimonialSlider'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { contactInfo } from '../data/contactInfo'
import { benefits } from '../data/homeData'

const statsData = [
  { value: '500+', label: 'Courses & Programs', icon: BookOpen },
  { value: '300+', label: 'Partner Institutions', icon: Landmark },
  { value: '10K+', label: 'Students Guided', icon: Users },
  { value: '95%', label: 'Student Satisfaction', icon: Heart },
]

const branchLocations = [
  {
    name: 'Karimangalam',
    label: 'Main Branch',
    address: '99/3 Agram Main Road, Karimangalam, Dharmapuri District, Tamil Nadu - 635111',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=99%2F3%20Agram%20Main%20Road%2C%20Karimangalam%2C%20Dharmapuri%20District%2C%20Tamil%20Nadu%20-%20635111',
    phone: contactInfo.phoneHref,
  },
  {
    name: 'Trichy',
    label: 'Our Branch',
    address: 'Welcome Complex, Race Course, Trichy, Tamil Nadu - 620021',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Welcome%20Complex%2C%20Race%20Course%2C%20Trichy%2C%20Tamil%20Nadu%20-%20620021',
    phone: contactInfo.phoneHref,
  },
]

function HomePage() {
  const { openEnquiry } = useEnquiry()
  const router = useRouter()

  useEffect(() => {
    const doScrollToContact = () => {
      const el = document.getElementById('contact') || document.getElementById('enquire')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    try {
      const shouldScroll = sessionStorage.getItem('scroll_to_contact')
      if (shouldScroll || window.location.hash === '#contact' || window.location.hash === '#enquire') {
        sessionStorage.removeItem('scroll_to_contact')
        setTimeout(doScrollToContact, 80)
        setTimeout(doScrollToContact, 350)
      }
    } catch {
      // ignore
    }

    if (window.location.hash && window.location.hash !== '#contact' && window.location.hash !== '#enquire') {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [router.asPath])

  return (
    <main className="home-page">
      {/* 1. MERGED HERO & WHY CHOOSE SECTION (Unified Card on Desktop & Mobile) */}
      <section className="home-hero-merged-section" aria-label="Welcome and Why Choose Sri Vaari Educational Groups">
        <div className="home-hero-merged-container">
          <div className="home-hero-merged-card">
            {/* Part 1: Top Welcome Split (Left: Hero Image Card, Right: Welcome Text) */}
            <div className="home-hero-split__grid">
              {/* Left: Hero Image Card */}
              <div className="home-hero-split__media">
                <HeroImageCard onEnquire={() => openEnquiry()} />
              </div>

              {/* Hero Content (Right on Desktop, Downside on Mobile) */}
              <div className="home-hero-split__content">
                <div className="home-hero-split__welcome-heading">
                  <img
                    src="/logo.png"
                    alt="Sri Vaari Educational Groups logo"
                    className="home-hero-split__welcome-logo"
                    width="56"
                    height="56"
                  />
                  <h1 className="home-hero-split__title-clean hero-entrance-title">
                    WELCOME TO SRI VAARI EDUCATIONAL GROUPS
                  </h1>
                  <ul className="home-hero-split__keywords" aria-label="Our services">
                    {[
                      { label: 'Education', Icon: GraduationCap },
                      { label: 'Admission', Icon: ClipboardCheck },
                      { label: 'Training', Icon: BookOpen },
                      { label: 'Global Opportunities', Icon: Globe2 },
                    ].map(({ label, Icon }) => (
                      <li className="home-hero-split__keyword" key={label}>
                        <span className="home-hero-split__keyword-icon">
                          <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <span className={`home-hero-split__keyword-label${label === 'Global Opportunities' ? ' home-hero-split__keyword-label--global' : ''}`}>
                          {label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="home-hero-split__body">
                  <div className="hero__check-paragraphs hero-entrance-paragraphs">
                    <p className="hero__check-para-text">
                      With 15 years of experience, Sri Vaari Educational Groups has been a trusted mentor for students aspiring to achieve academic excellence, proudly assisting more than 10,000 aspirants in securing admissions to premier colleges and universities across the nation and abroad.
                    </p>

                    <p className="hero__check-para-text hero__check-para-text--desktop-only">
                      From identifying the ideal career pathway in Medical, Engineering, Allied Health Sciences, or Management to navigating entrance cut-offs and quota counselling, our dedicated advisors provide end-to-end guidance tailored to each student's goals.
                    </p>

                    <p className="hero__check-para-text hero__check-para-text--desktop-only">
                      Join the thousands of successful doctors, engineers, and professionals who have trusted Sri Vaari Educational Groups to turn their ambitions into reality and build enduring career success.
                    </p>
                  </div>

                  <div className="hero__note hero-entrance-note">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Your initial counselling consultation is completely free of charge.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Part 2: Why Choose Us (Left: Text & 4 Pillars, Right: Visual Image) */}
            <div className="why-choose-banner__card-body">
              {/* Left Side: Text & Features */}
              <div className="why-choose-banner__text reveal-fade-up">
                <h2 className="why-choose-banner__title">
                  WHY CHOOSE SRI VAARI EDUCATIONAL GROUPS?
                </h2>

                <p className="why-choose-banner__desc">
                  <span className="why-choose-banner__desc--desktop-only">
                    Choosing Sri Vaari Educational Groups means partnering with dedicated educational advisors committed to your future.{' '}
                  </span>
                  With <strong>15 years of expertise</strong> and direct relationships with premier institutions, we transform confusing cut-offs and stressful admission procedures into a clear, confident path to your dream college.
                </p>

                {/* 4 Core Pillars */}
                <div className="why-choose-banner__grid reveal-stagger-group">
                  <div className="why-choose-banner__feature reveal-stagger-item">
                    <div className="why-choose-banner__feature-icon">
                      <Users size={18} aria-hidden="true" />
                    </div>
                    <div className="why-choose-banner__feature-content">
                      <h3 className="why-choose-banner__feature-title">Personalized 1-on-1 Mentorship</h3>
                      <p className="why-choose-banner__feature-desc why-choose-banner__feature-desc--desktop-only">
                        Tailored course &amp; college shortlisting matching your 12th/UG cut-offs, aptitude, and budget.
                      </p>
                    </div>
                  </div>

                  <div className="why-choose-banner__feature reveal-stagger-item">
                    <div className="why-choose-banner__feature-icon">
                      <Award size={18} aria-hidden="true" />
                    </div>
                    <div className="why-choose-banner__feature-content">
                      <h3 className="why-choose-banner__feature-title">300+ Verified Top Institutions</h3>
                      <p className="why-choose-banner__feature-desc why-choose-banner__feature-desc--desktop-only">
                        Direct tie-ups with leading NAAC A++ &amp; NBA accredited Engineering, Medical &amp; Management colleges.
                      </p>
                    </div>
                  </div>

                  <div className="why-choose-banner__feature reveal-stagger-item">
                    <div className="why-choose-banner__feature-icon">
                      <CheckCircle2 size={18} aria-hidden="true" />
                    </div>
                    <div className="why-choose-banner__feature-content">
                      <h3 className="why-choose-banner__feature-title">End-to-End Admission Support</h3>
                      <p className="why-choose-banner__feature-desc why-choose-banner__feature-desc--desktop-only">
                        Complete guidance on TNEA/NEET counselling, application paperwork, quota seats, and enrollment.
                      </p>
                    </div>
                  </div>

                  <div className="why-choose-banner__feature reveal-stagger-item">
                    <div className="why-choose-banner__feature-icon">
                      <ShieldCheck size={18} aria-hidden="true" />
                    </div>
                    <div className="why-choose-banner__feature-content">
                      <h3 className="why-choose-banner__feature-title">100% Ethical &amp; Transparent</h3>
                      <p className="why-choose-banner__feature-desc why-choose-banner__feature-desc--desktop-only">
                        Zero hidden fees, transparent fee structures, and dedicated scholarship &amp; education loan support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Visual Image with Badges */}
              <div className="why-choose-banner__visual hero__visual reveal-scale-in">
                <div className="hero__image-wrapper">
                  <img
                    src="/images/indian-admissions-guidance.jpg"
                    alt="Indian students and counsellor discussing academic roadmap"
                    loading="eager"
                  />
                </div>

                <div className="hero__badge">
                  <div className="hero__badge-icon">
                    <GraduationCap size={22} aria-hidden="true" />
                  </div>
                  <div className="hero__badge-text">
                    <strong>15 Years &amp; 10,000+ Students</strong>
                    <span>Securing admissions across the nation</span>
                  </div>
                </div>
                <div className="hero__accent" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. IMPACT STATISTICS */}
      <section className="stats-section" aria-label="Key statistics">
        <div className="container stats-container">
          <div className="stats-grid reveal-stagger-group">
            {statsData.map(({ value, label, icon: Icon }) => (
              <StatCounter
                key={label}
                value={value}
                label={label}
                icon={Icon}
                className="stat-card--ribbon reveal-stagger-item"
              />
            ))}
          </div>
        </div>
      </section>


      {/* 4b. BENEFITS & CORE STRENGTHS SLIDER */}
      <section className="home-section home-section--tint">
        <div className="container home-benefit-container reveal-fade-up">
          <SectionHeading
            title="Guidance Built with Care & Integrity."
            description="We don't believe in one-size-fits-all advice. We tailor every recommendation to your individual strengths, career ambitions, and family budget."
          />

          <BenefitSlider />
        </div>
      </section>


      {/* 6. STUDENT TESTIMONIALS */}
      <section className="home-section home-section--tint">
        <div className="container reveal-fade-up">
          <SectionHeading
            title="Stories of Clarity, Relief & Success."
            description="Hear how students and families found peace of mind and secured admissions into top colleges through our patient guidance."
          />

          <div className="testimonials-showcase">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* 7. CONTACT / DIRECT ENQUIRY */}
      <section className="home-section" id="contact" aria-label="Contact and Enquiry">
        <div className="container contact-layout reveal-fade-up">
          {/* Left Column: Direct Contact Details */}
          <div className="contact-details">
            <SectionHeading
              title="Let’s Talk About Your Future."
              description="Reach our advisory desk directly or leave your details below. A caring senior counsellor will connect with you for a personalized session."
            />

            <div className="contact-cards-grid reveal-stagger-group">
              <a href={contactInfo.phoneHref} className="contact-card reveal-stagger-item">
                <span className="contact-card__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div className="contact-card__info">
                  <small className="contact-card__label">Direct Call</small>
                  <strong className="contact-card__value">{contactInfo.phoneDisplay}</strong>
                </div>
              </a>

              <a href={contactInfo.emailHref} className="contact-card reveal-stagger-item">
                <span className="contact-card__icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <div className="contact-card__info">
                  <small className="contact-card__label">Email Support</small>
                  <strong className="contact-card__value">{contactInfo.email}</strong>
                </div>
              </a>

              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-card contact-card--whatsapp reveal-stagger-item"
              >
                <span className="contact-card__icon contact-card__icon--whatsapp" aria-hidden="true">
                  <WhatsAppIcon size={20} />
                </span>
                <div className="contact-card__info">
                  <small className="contact-card__label">WhatsApp</small>
                  <strong className="contact-card__value">Chat with a Counsellor</strong>
                </div>
              </a>

              <div className="contact-card contact-card--static reveal-stagger-item">
                <span className="contact-card__icon" aria-hidden="true">
                  <Clock3 size={20} />
                </span>
                <div className="contact-card__info">
                  <small className="contact-card__label">Office Hours</small>
                  <strong className="contact-card__value">{contactInfo.officeHours}</strong>
                </div>
              </div>
            </div>

            {/* Map & In-Person Advisory Card */}
            <section className="home-branches reveal-fade-up" aria-labelledby="home-branches-title">
              <header className="home-branches__header">
                <span className="home-branches__pin" aria-hidden="true"><MapPin size={23} /></span>
                <span className="home-branches__eyebrow">VISIT US</span>
                <h2 id="home-branches-title" className="home-branches__title">Our Branches</h2>
                <span className="home-branches__underline" aria-hidden="true" />
              </header>
              <div className="home-branches__grid">
                {branchLocations.map((branch, index) => (
                  <article className="home-branch-card reveal-fade-up" key={branch.name} style={{ transitionDelay: `${index * 120}ms` }}>
                    <span className="home-branch-card__accent" aria-hidden="true" />
                    <div className="home-branch-card__content">
                      <span className={`home-branch-card__badge${index === 0 ? ' home-branch-card__badge--main' : ''}`}>{branch.label}</span>
                      <h3 className="home-branch-card__city">{branch.name}</h3>
                      <address className="home-branch-card__address">{branch.address}</address>
                      <div className="home-branch-card__actions">
                        <a className="home-branch-card__button home-branch-card__button--primary" href={branch.mapLink} target="_blank" rel="noreferrer" aria-label={`Get directions to ${branch.name}`}>
                          <Navigation size={15} aria-hidden="true" /> Get Directions
                        </a>
                        <a className="home-branch-card__button home-branch-card__button--secondary" href={branch.phone} aria-label={`Call Sri Vaari Educational Groups about ${branch.name}`}>
                          <Phone size={15} aria-hidden="true" /> Call
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="home-branches__note">
                <CalendarDays size={15} aria-hidden="true" />
                <span>In-person counselling sessions available by appointment</span>
              </div>
            </section>
          </div>

          {/* Right Column: Direct Enquiry Form Panel */}
          <div className="enquiry-panel reveal-fade-up">
            <div className="enquiry-panel__header">
              <h2 className="enquiry-panel__title">Contact Us</h2>
              <p className="enquiry-panel__desc">
                Fill in your details below to schedule a 1-on-1 personalized academic guidance session.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
