"use client"

import { useRef, useState } from "react"

const fmt = (s) => {
  if (!Number.isFinite(s)) return "--:--"
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`
}

export default function LabVideo() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(NaN)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <section className="sec work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head" data-reveal data-sys="LAB.FEED // LIVE">
          <div>
            <p className="eyebrow">In the lab</p>
            <h2 className="h2" id="work-title">
              Here’s what we’re <b>working on</b>
            </h2>
          </div>
          <p className="lede">
            A look inside the SageIQ lab: prototypes, test runs and the robots we’re teaching to work alongside people.
          </p>
        </div>

        <div className={`player${playing ? " is-playing" : ""}`} data-reveal>
          {/* preload="none": the 12 MB file only downloads when someone presses play */}
          <video
            ref={videoRef}
            src="/videos/SageVideo.mp4"
            poster="/img/intelligent_robotics.jpg"
            preload="none"
            playsInline
            loop
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onClick={toggle}
          />
          <div className="reticle-c" aria-hidden="true" />
          <div className="player-ui">
            <div className="player-meta">
              <span className="rec">LAB FOOTAGE</span>
              <span>SAGE-VIDEO</span>
            </div>
            <button className="play" type="button" aria-label={playing ? "Pause lab video" : "Play lab video"} onClick={toggle}>
              {playing ? (
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ margin: 0 }} aria-hidden="true">
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15l13-7.5z" />
                </svg>
              )}
            </button>
            <div className="player-bar">
              <span>{fmt(time)}</span>
              <span
                className="track-line"
                style={{ "--p": `${Number.isFinite(duration) && duration > 0 ? (time / duration) * 100 : 0}%` }}
              />
              <span>{fmt(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
