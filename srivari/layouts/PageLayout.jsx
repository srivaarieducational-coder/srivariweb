import { useRouter } from 'next/router'
import EnquiryModal from '../components/EnquiryModal'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import FloatingSocialBar from '../components/FloatingSocialBar'
import { useEnquiry } from '../context/EnquiryContext'
import useBlobButtons from '../hooks/useBlobButtons'
import useScrollReveal from '../hooks/useScrollReveal'

function PageLayout({ children }) {
  const router = useRouter()
  useBlobButtons()
  useScrollReveal([router.asPath])
  const { isOpen, closeEnquiry, enquiryContext } = useEnquiry()

  const isTermsPage = router.pathname === '/terms-and-conditions' || router.pathname === '/terms'

  return (
    <div id="top" className="app-shell">
      <Navbar />
      <div className="app-shell__main">
        <div key={router.asPath} className="page-route-transition">
          {children}
        </div>
      </div>
      {!isTermsPage && <Footer />}
      
      {/* Floating Right-Side Social Bar and Scroll-to-Top Card */}
      <FloatingSocialBar />

      {/* Global Enquiry Popup Modal */}
      <EnquiryModal
        isOpen={isOpen}
        onClose={closeEnquiry}
        contextName={enquiryContext?.title || enquiryContext?.name}
        initialCourse={enquiryContext?.course}
        initialLocation={enquiryContext?.location}
      />
    </div>
  )
}

export default PageLayout
