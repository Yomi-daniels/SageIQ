'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { usePrivacy } from '@/context/PrivacyContext'

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)
  const { openPrivacy } = usePrivacy()

  useEffect(() => {
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (!cookieConsent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    // Store acceptance in localStorage and set a cookie
    localStorage.setItem('cookieConsent', 'accepted')
    document.cookie = 'cookieConsent=accepted; path=/; max-age=' + (365 * 24 * 60 * 60) // 1 year
    setIsVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="cookie" role="region" aria-label="Cookie consent">
      <div className="cookie-in">
        <div className="cookie-copy">
          <p className="cookie-title">&gt; cookies.request</p>
          <p>
            We use cookies to personalize content, measure traffic and improve your experience. By clicking Accept, you
            agree to this use of cookies.{" "}
            <button type="button" className="cookie-link" onClick={openPrivacy}>
              Learn more
            </button>
          </p>
        </div>
        <div className="cookie-actions">
          <button type="button" className="btn btn-primary" onClick={handleAccept}>
            Accept
          </button>
          <button type="button" className="btn btn-ghost" onClick={handleReject}>
            Reject
          </button>
          <button type="button" className="x" aria-label="Close" onClick={() => setIsVisible(false)}>
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
