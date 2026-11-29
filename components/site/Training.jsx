import { EnrollButton } from "./EnrollContext"

const TRACKS = [
  {
    id: "ai",
    code: "SIQ-AI",
    title: "AI & Machine Learning",
    tagline: "Go from first model to deployed system.",
    topics: ["Python, data prep and model training", "Neural networks and computer vision", "Deploying and monitoring models"],
  },
  {
    id: "data",
    code: "SIQ-DS",
    title: "Data Science",
    tagline: "Turn raw data into decisions people trust.",
    topics: ["SQL, pandas and analysis workflows", "Statistics and experiment design", "Dashboards and storytelling with data"],
  },
  {
    id: "web",
    code: "SIQ-WD",
    title: "Web Development",
    tagline: "Build the products AI runs inside.",
    topics: ["HTML, CSS, JavaScript and React", "APIs, databases and auth", "Shipping fast, accessible sites"],
  },
]

export default function Training() {
  return (
    <section className="sec" id="training" aria-labelledby="tr-title">
      <div className="wrap">
        <div className="sec-head" data-reveal data-sys="TRACKS // 03">
          <div>
            <p className="eyebrow">Training</p>
            <h2 className="h2" id="tr-title">
              Learn the skills <b>behind the systems</b>
            </h2>
          </div>
          <p className="lede">
            Three hands-on tracks, each open to beginners and experienced builders. Pick a track, tell us your level,
            and we’ll place you in the right cohort.
          </p>
        </div>
        <div className="tracks">
          {TRACKS.map((t, i) => (
            <article className="track brk" data-reveal key={t.id}>
              <span className="bk" />
              <div className="track-top">
                <span className="eyebrow">Track</span>
                <span className="track-code">{t.code}</span>
              </div>
              <h3>{t.title}</h3>
              <p>{t.tagline}</p>
              <ul>
                {t.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <div className="levels">
                <span>Beginner</span>
                <span>Intermediate</span>
                <span>Advanced</span>
              </div>
              <EnrollButton track={t.id} className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`}>
                Enroll in this track
              </EnrollButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
