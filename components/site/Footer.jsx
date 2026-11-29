"use client"

import { usePrivacy } from "@/context/PrivacyContext"
import { useTerms } from "@/context/TermsContext"
import { useCookie } from "@/context/CookieContext"
import { EnrollButton } from "./EnrollContext"
import { ArrowRight } from "./icons"

export default function Footer() {
  const { openPrivacy } = usePrivacy()
  const { openTerms } = useTerms()
  const { openCookie } = useCookie()
  const year = new Date().getFullYear()

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cta" data-reveal>
          <h2>
            Ready to work <b>smarter</b> with AI?
          </h2>
          <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap" }}>
            <EnrollButton>
              Enroll now <ArrowRight />
            </EnrollButton>
            <a className="btn btn-ghost" href="#contact">
              Contact us
            </a>
          </div>
        </div>
        <div className="foot-cols">
          <div className="foot-brand">
            <a className="logo" href="#top">
              <img src="/img/logo.png" alt="" width={38} height={37} />
              <span>
                Sage<i>IQ</i>
              </span>
            </a>
            <p>SageIQ helps businesses and individuals learn, grow and scale with modern AI and robotics solutions.</p>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul>
              <li><a href="#top">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#training">Training</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            {/* TODO: point these at real pages once they exist */}
            <ul>
              <li><a href="#top">Blog</a></li>
              <li><a href="#top">Careers</a></li>
              <li><a href="#top">Partnerships</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><button type="button" onClick={openPrivacy}>Privacy Policy</button></li>
              <li><button type="button" onClick={openTerms}>Terms of Service</button></li>
              <li><button type="button" onClick={openCookie}>Cookie Policy</button></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="wordmark" aria-hidden="true">
        SageIQ
      </p>
      <div className="wrap foot-bottom">
        <span suppressHydrationWarning>© {year} SageIQ. All rights reserved.</span>
        <span className="live">SIQ-CORE ONLINE</span>
        {/* TODO: add real profile URLs */}
        <div className="socials">
          <a href="#top">Twitter</a>
          <a href="#top">LinkedIn</a>
          <a href="#top">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
