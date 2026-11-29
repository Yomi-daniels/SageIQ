"use client"

import { useEffect, useRef, useState } from "react"
import { useEnroll } from "./EnrollContext"
import { ArrowRight, Close } from "./icons"

const LINKS = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Training", "#training"],
  ["Contact", "#contact"],
]

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="SageIQ home">
      <img src="/img/logo.png" alt="" width={38} height={37} />
      <span>
        Sage<i>IQ</i>
      </span>
    </a>
  )
}

export default function Header() {
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("")
  const { openEnroll } = useEnroll()

  // Solid background after scrolling, hide on scroll down. Class toggles only: no React re-render per scroll.
  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const el = navRef.current
        if (el) {
          el.classList.toggle("is-solid", y > 24)
          el.classList.toggle("is-hidden", y > last && y > 320)
        }
        last = y
        ticking = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Highlight the section in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    ;["about", "services", "training", "contact"].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <header className="nav" ref={navRef}>
        <div className="wrap nav-in">
          <Logo />
          <ul className="nav-links">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={active === href ? "is-active" : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button className="btn btn-primary nav-cta" type="button" onClick={() => openEnroll()}>
            Enroll now <ArrowRight />
          </button>
          <button
            className="burger"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="drawer"
            onClick={() => setMenuOpen(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </header>

      <div className={`drawer${menuOpen ? " is-open" : ""}`} id="drawer" aria-hidden={!menuOpen}>
        <div className="drawer-top">
          <Logo />
          <button className="x" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <Close />
          </button>
        </div>
        <ol>
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ol>
        <button
          className="btn btn-primary"
          type="button"
          style={{ justifyContent: "center", "--h": "56px" }}
          onClick={() => {
            setMenuOpen(false)
            openEnroll()
          }}
        >
          Enroll now
        </button>
      </div>
    </>
  )
}
