import { useEffect } from 'react'
import { useRouter } from 'next/router'

/**
 * ScrollToTop Component
 * Automatically resets scroll position to the top of the page on route changes.
 */
function ScrollToTop() {
  const { asPath } = useRouter()

  useEffect(() => {
    try {
      if (sessionStorage.getItem('scroll_to_contact')) {
        return
      }
    } catch {
      // ignore
    }

    const hashIndex = asPath.indexOf('#')
    if (hashIndex !== -1) {
      const hash = asPath.slice(hashIndex)
      const element = document.querySelector(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    // Instantly reset viewport scroll to starting top position
    window.scrollTo(0, 0)
  }, [asPath])

  return null
}

export default ScrollToTop
