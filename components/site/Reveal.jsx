"use client"

import { useEffect } from "react"

/**
 * Reveals [data-reveal] elements once as they scroll into view.
 * Anything already on screen at load stays visible (no flash, good for SEO/thumbnails).
 * One IntersectionObserver for the whole page; no scroll listeners.
 */
export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target
          const sibs = el.parentElement
            ? [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"))
            : [el]
          el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 4) * 70}ms`
          el.classList.add("revealed")
          el.classList.remove("will-reveal")
          io.unobserve(el)
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    )

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add("will-reveal")
        io.observe(el)
      }
    })
    return () => io.disconnect()
  }, [])

  return null
}
