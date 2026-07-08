import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Resets scroll position on every route change so users don't land
// mid-page when navigating between Home / Shop / Product / etc.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
