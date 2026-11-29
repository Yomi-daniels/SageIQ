"use client"

import { useState } from "react"
import { ArrowRight } from "./icons"

const SERVICES = [
  {
    title: "Intelligent Robotics",
    img: "/img/intelligent_robotics.jpg",
    body: "Robots that perceive, decide and act, built for real environments, not demos.",
  },
  {
    title: "AI-Powered Automation",
    img: "/img/automation.jpg",
    body: "Replace repetitive work with pipelines that run themselves and report back.",
  },
  {
    title: "Machine Learning Systems",
    img: "/img/machine_learning.jpg",
    body: "Models trained on your data, deployed where your team already works.",
  },
  {
    title: "Smart Industrial Solutions",
    img: "/img/smart_industrial.jpg",
    body: "Sensors, vision and control systems that keep production lines efficient.",
  },
  {
    title: "Human–Robot Interaction",
    img: "/img/human_robot_interaction.jpg",
    body: "Interfaces that make machines safe, clear and natural to work alongside.",
  },
]

export default function Services() {
  const [open, setOpen] = useState(0)
  const total = String(SERVICES.length).padStart(2, "0")

  return (
    <section className="sec services" id="services" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="sec-head" data-reveal data-sys="MODULES // 05">
          <div>
            <p className="eyebrow">What we build</p>
            <h2 className="h2" id="svc-title">
              <b>Intelligent</b> innovation
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <p className="lede">
              We design intelligent robotics and AI-driven systems that transform how industries operate, automate
              and evolve.
            </p>
            <div style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap" }}>
              <a className="link-arrow" href="#work">
                See what we’re building →
              </a>
              <a className="link-arrow" href="#contact">
                Talk to our team →
              </a>
            </div>
          </div>
        </div>

        <div className="panels" data-reveal>
          {SERVICES.map((s, i) => (
            <a
              key={s.title}
              className={`panel brk${open === i ? " is-open" : ""}`}
              href="#contact"
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
            >
              <span className="bk" />
              <span className="panel-tint" />
              <img src={s.img} alt="" loading="lazy" />
              <span className="go">
                <ArrowRight />
              </span>
              <div className="panel-body">
                <span className="panel-num">
                  {String(i + 1).padStart(2, "0")} / {total}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
