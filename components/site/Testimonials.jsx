"use client"

import { useRef } from "react"
import { ArrowLeft, ArrowRight } from "./icons"

const TESTIMONIALS = [
  {
    name: "Adebayo Ogunleye",
    role: "Founder, PayLink Africa",
    img: "/img/nigerian-man-1.jpg",
    quote: "This platform completely changed how we run our operations. Everything is faster, cleaner and easier to manage. Honestly, it just works.",
  },
  {
    name: "Chioma Okafor",
    role: "Product Manager, LagosTech",
    img: "/img/nigerian-woman-1.jpg",
    quote: "The support team is top-tier. Any issue we had was handled quickly, and the constant updates show they truly understand the Nigerian market.",
  },
  {
    name: "Sadiq Bello",
    role: "Operations Lead, Swift Logistics NG",
    img: "/img/nigerian-man-2.jpg",
    quote: "Automation alone saved us hours every week. Integrating this into our workflow was one of the best decisions we made this year.",
  },
  {
    name: "Blessing Eze",
    role: "CEO, Bloom Digital Agency",
    img: "/img/nigerian-woman-2.jpg",
    quote: "From onboarding to daily usage, the experience has been smooth. The insights we get now help us make better business decisions.",
  },
  {
    name: "Tunde Adeyemi",
    role: "CTO, FinEdge Solutions",
    img: "/img/nigerian-man-3.jpg",
    quote: "Security, performance and scalability are solid. As a tech lead, I’m confident recommending this platform to any serious business.",
  },
  {
    name: "Zainab Musa",
    role: "Marketing Lead, GrowthHub NG",
    img: "/img/nigerian-woman-3.jpg",
    quote: "The analytics are clear and actionable. We finally understand what’s working and what isn’t, without guessing.",
  },
]

export default function Testimonials() {
  const trackRef = useRef(null)
  const scroll = (dir) => {
    const el = trackRef.current
    if (!el || !el.firstElementChild) return
    const step = el.firstElementChild.getBoundingClientRect().width + 16
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <section className="sec" id="testimonials" aria-labelledby="t-title">
      <div className="wrap">
        <div className="quotes-head" data-reveal>
          <div>
            <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
              Testimonials
            </p>
            <h2 className="h2" id="t-title">
              Trusted by teams <b>across Nigeria</b>
            </h2>
          </div>
          <div className="arrows">
            <button className="arrow" type="button" aria-label="Previous testimonials" onClick={() => scroll(-1)}>
              <ArrowLeft />
            </button>
            <button className="arrow" type="button" aria-label="Next testimonials" onClick={() => scroll(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="quotes" ref={trackRef} tabIndex={0} aria-label="Testimonials, scroll horizontally">
          {TESTIMONIALS.map((t) => (
            <figure className="quote brk" key={t.name}>
              <span className="bk" />
              <span className="quote-mark" />
              <blockquote>{t.quote}</blockquote>
              <footer>
                <img src={t.img} alt="" loading="lazy" />
                <div>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </div>
              </footer>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
