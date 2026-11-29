import { HudClock, BrandDecode } from "./HeroIslands"
import { ArrowRight } from "./icons"

const Meter = ({ on }) => (
  <span className="meter">
    {[0, 1, 2, 3, 4].map((i) => (
      <i key={i} className={i < on ? "on" : undefined} />
    ))}
  </span>
)

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-noise" aria-hidden="true" />
      <div className="floor" aria-hidden="true">
        <div className="floor-plane">
          <div className="floor-grid" />
        </div>
      </div>
      <div className="horizon" aria-hidden="true" />

      <div className="wrap hud">
        <div className="hud-bar" aria-hidden="true">
          <span className="live">
            SIQ-CORE <b>Online</b>
          </span>
          <span className="hud-hide-sm">
            Modules <b>05/05</b>
          </span>
          <span className="hud-hide-sm">
            Cohort <b>Enrolling</b>
          </span>
          <span>
            WAT <HudClock />
          </span>
        </div>

        <div className="hero-in">
          <div className="hero-copy">
            <p className="sys">
              <span>&gt; init sageiq</span>
              <span className="pill">AI · Robotics · Training</span>
              <span className="caret" />
            </p>
            <h1 id="hero-title" aria-label="Smarter decisions. Faster solutions. Powered by SageIQ">
              <span className="line h1-kicker" aria-hidden="true">
                <span>
                  <b>Smarter decisions.</b> Faster solutions.
                </span>
              </span>
              <span className="line h1-main ghost" aria-hidden="true">
                <span>Powered by</span>
              </span>
              <span className="line h1-main" aria-hidden="true" style={{ paddingBottom: ".14em" }}>
                <span>
                  <BrandDecode text="SageIQ" />
                </span>
              </span>
            </h1>
            <p className="lede">
              Unlock the future of intelligence. We help businesses automate processes, gain insight and scale with
              AI-driven systems, and we train the people who build them.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-cut" href="#contact">
                Get started <ArrowRight />
              </a>
              <a className="btn btn-frame" href="#services">
                Explore solutions
              </a>
            </div>
            <div className="readouts">
              <div className="ro">
                <small>Disciplines</small>
                <b>05</b>
                <Meter on={5} />
              </div>
              <div className="ro">
                <small>Tracks</small>
                <b>03</b>
                <Meter on={3} />
              </div>
              <div className="ro">
                <small>Levels</small>
                <b>All</b>
                <Meter on={5} />
              </div>
            </div>
          </div>

          <div className="scan" aria-hidden="true">
            <svg className="rings" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="49.5" strokeOpacity=".08" />
              <g className="ring-spin">
                <circle cx="50" cy="50" r="45" strokeOpacity=".5" strokeDasharray=".6 3.4" />
              </g>
              <g className="ring-spin rev">
                <circle cx="50" cy="50" r="40" strokeOpacity=".35" strokeDasharray="18 6 2 6" strokeWidth="1.5" />
              </g>
              <circle cx="50" cy="50" r="33" strokeOpacity=".1" />
            </svg>
            <img src="/img/robot.png" alt="" width={760} height={1092} fetchPriority="high" />
            <div className="reticle">
              <i />
              <i />
              <i />
              <i />
              <span>TARGET LOCK · ID-SIQ01</span>
            </div>
            <span className="beam" />
            <div className="tag tag-t">
              <small>Neural net</small>
              <b>Inference · 12 ms</b>
            </div>
            <div className="tag tag-l">
              <small>Vision model</small>
              <b>Face mesh · 98.4%</b>
            </div>
            <div className="tag tag-r">
              <small>Actuators</small>
              <b>Calibrated</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
