import { FileCheck2, GraduationCap, RotateCcw, ShieldCheck } from 'lucide-react'
import { useEffect } from 'react'
import CollegeCard from '../components/CollegeCard'
import { useEnquiry } from '../context/EnquiryContext'
import { schoolBoards } from '../data/schoolCoursesData'

function SchoolCoursesPage() {
  const { openEnquiry } = useEnquiry()

  useEffect(() => {
    document.title = 'Courses for 10th, 11th & 12th | NIOS & Open Schooling | Sri Vaari Educational Groups'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Direct admission, Transfer of Credit (TOC), and coaching guidance for 10th, 11th, and 12th standards through NIOS and recognized Open Boards at Sri Vaari Educational Groups.'
      )
    }
  }, [])

  const handleEnquireClick = (boardName) => {
    openEnquiry({
      initialCourse: boardName || '10th / 11th / 12th Courses',
      initialStream: 'School Education & Open Boards',
      source: `School Courses: ${boardName || 'General Inquiry'}`,
    })
  }

  return (
    <main className="school-page">
      {/* 1. HERO SECTION */}
      <header className="page-hero school-hero">
        <div className="container school-hero__container">
          <div className="school-hero__eyebrow page-hero-eyebrow">
            <span>10TH &amp; 12TH OPEN SCHOOLING</span>
          </div>

          <h1 className="page-hero__title school-hero__title page-hero-title">
            Complete 10th &amp; 12th
            <br />
            <span className="text-highlight">with the Right Schooling Path.</span>
          </h1>

          <p className="page-hero__lead school-hero__lead page-hero-lead">
            Flexible 10th and 12th pathways through recognized open boards. Get help with admissions, subject choices, and Transfer of Credit (TOC).
          </p>

          <div className="school-hero__features page-hero-features">
            <div className="school-hero__feature-item">
              <div className="school-hero__feature-icon">
                <ShieldCheck size={16} aria-hidden="true" />
              </div>
              <span className="school-hero__feature-text">
                Govt. recognized
              </span>
            </div>

            <div className="school-hero__feature-item">
              <div className="school-hero__feature-icon">
                <RotateCcw size={16} aria-hidden="true" />
              </div>
              <span className="school-hero__feature-text">
                Year recovery
              </span>
            </div>

            <div className="school-hero__feature-item">
              <div className="school-hero__feature-icon">
                <GraduationCap size={16} aria-hidden="true" />
              </div>
              <span className="school-hero__feature-text">
                College ready
              </span>
            </div>

            <div className="school-hero__feature-item">
              <div className="school-hero__feature-icon">
                <FileCheck2 size={16} aria-hidden="true" />
              </div>
              <span className="school-hero__feature-text">
                English / Tamil
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. RECOGNIZED SCHOOL BOARDS SHOWCASE */}
      <div className="colleges-content-section">
        <div className="container">
          <div className="colleges-stream-content">
            <section className="colleges-stream-section" aria-labelledby="heading-school-boards">
              <div className="colleges-stream-section__header">
                <div className="colleges-stream-section__title-group">
                  <div className="colleges-stream-section__icon-wrap colleges-stream-section__icon-wrap--engineering">
                    <GraduationCap size={20} aria-hidden="true" />
                  </div>
                  <div className="colleges-stream-section__text-col">
                    <h2 id="heading-school-boards" className="colleges-stream-section__title">
                      <span>Recognized School Boards</span>
                      <span className="colleges-stream-section__count-badge">
                        {schoolBoards.length} Boards
                      </span>
                    </h2>
                  </div>
                </div>
              </div>

              {/* Exact Colleges Cards Grid */}
              <div className="colleges-cards-grid school-boards-grid">
                {schoolBoards.map((board) => (
                  <CollegeCard
                    key={board.id}
                    name={board.name}
                    image={board.image}
                    onClick={() => handleEnquireClick(`${board.name} Admission`)}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

export default SchoolCoursesPage
