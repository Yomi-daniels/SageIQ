import { EnrollButton } from "./EnrollContext"
import { ArrowRight } from "./icons"

const DISCIPLINES = [
  "Intelligent Robotics",
  "AI-Powered Automation",
  "Machine Learning Systems",
  "Smart Industrial Solutions",
  "Human–Robot Interaction",
]

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <ul key={k}>
            {DISCIPLINES.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

const PILLARS = [
  {
    code: "MOD-01",
    title: "Smarter workflows, faster results",
    body: "Next-gen automation tools that simplify your process and free up time for creative work.",
    icon: (
      <path d="M9 4a3 3 0 0 0-3 3v.2A3 3 0 0 0 4 10a3 3 0 0 0 1 2.2A3 3 0 0 0 6 17a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3v.2a3 3 0 0 1 2 2.8 3 3 0 0 1-1 2.2A3 3 0 0 1 18 17a3 3 0 0 1-3 3h0a3 3 0 0 1-3-3" />
    ),
  },
  {
    code: "MOD-02",
    title: "AI-powered code & creativity",
    body: "Write, build and ship with AI tools designed to accelerate your ideas.",
    icon: <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13 6l-2 12" />,
  },
  {
    code: "MOD-03",
    title: "Designed for innovators",
    body: "From prompts to creative engines, everything you need to push boundaries.",
    icon: (
      <>
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
      </>
    ),
  },
  {
    code: "MOD-04",
    title: "Future tools, today",
    body: "Cutting-edge AI solutions built for speed, clarity and real-world impact.",
    icon: <path d="M3 11l18-8-8 18-2-8z" />,
  },
]

export default function About() {
  return (
    <section className="sec about" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="sec-head" data-reveal data-sys="SYS.ABOUT // 01">
          <div>
            <p className="eyebrow">About SageIQ</p>
            <h2 className="h2" id="about-title">
              You don’t have to <b>know</b> it all. We’ll <b>equip</b> you with all you need.
            </h2>
          </div>
          <p className="lede">
            SageIQ builds intelligent tools for teams that want to move faster, and teaches the skills to use them.
            Bring the problem; we bring the systems and the know-how.
          </p>
        </div>

        <div className="pillars">
          <figure className="pillar pillar-img brk" data-reveal style={{ margin: 0 }}>
            <span className="bk" />
            <span className="scanline" />
            <img src="/img/AiImae.jpg" alt="Portrait lit by a cyan interface glow" loading="lazy" />
            <figcaption>
              <p>
                Built for people who <b>build the future</b>.
              </p>
              <EnrollButton className="btn btn-white">
                Enroll now <ArrowRight />
              </EnrollButton>
            </figcaption>
          </figure>
          {PILLARS.map((p) => (
            <article className="pillar brk" data-reveal key={p.code}>
              <span className="bk" />
              <span className="code">{p.code}</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  {p.icon}
                </svg>
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
