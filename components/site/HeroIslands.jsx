"use client"

import { useEffect, useRef, useState } from "react"

/** Live clock in West Africa Time for the HUD bar. */
export function HudClock() {
  const [time, setTime] = useState("--:--:--")
  useEffect(() => {
    let fmt
    try {
      fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    } catch {
      fmt = null
    }
    const tick = () => setTime(fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8))
    tick()
    const iv = setInterval(tick, 1000)
    return () => clearInterval(iv)
  }, [])
  return <b suppressHydrationWarning>{time}</b>
}

/** "SageIQ" decodes from random glyphs once on load. Static text for reduced motion and before JS. */
export function BrandDecode({ text = "SageIQ" }) {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const node = ref.current
    if (!node) return
    const glyphs = "01<>/#$%&*+=?ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const total = 26
    let f = 0
    let timer
    const run = () => {
      node.textContent = [...text]
        .map((c, i) => (f > (total * (i + 1)) / text.length ? c : glyphs[(Math.random() * glyphs.length) | 0]))
        .join("")
      if (++f <= total) timer = setTimeout(run, 38)
      else node.textContent = text
    }
    timer = setTimeout(run, 450)
    return () => clearTimeout(timer)
  }, [text])
  return (
    <span className="brand-word">
      <span ref={ref}>{text}</span>
      <span className="ul" />
    </span>
  )
}
