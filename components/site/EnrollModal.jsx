"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Close } from "./icons"

const TRACKS = [
  { id: "ai", label: "AI & Machine Learning" },
  { id: "data", label: "Data Science" },
  { id: "web", label: "Web Development" },
  { id: "other", label: "Other" },
]
const LEVELS = [
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
]

export default function EnrollModal({ open, initialTrack = "ai", onClose }) {
  const dialogRef = useRef(null)
  const [track, setTrack] = useState(initialTrack)
  const [status, setStatus] = useState("idle") // idle | sending | success | error
  const [error, setError] = useState("")
  const [progress, setProgress] = useState(0)

  // Sync the native <dialog> with the `open` prop
  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  // Fake progress while the request is in flight; finishes when it returns
  useEffect(() => {
    if (status !== "sending") return
    setProgress(8)
    const iv = setInterval(() => setProgress((p) => (p < 88 ? p + 8 : p)), 180)
    return () => clearInterval(iv)
  }, [status])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const fd = new FormData(form)
    const payload = {
      fullName: fd.get("fullName") || "",
      email: fd.get("email") || "",
      phone: fd.get("phone") || "",
      trainingInterest: fd.get("track") || "",
      customTraining: fd.get("customTraining") || "",
      experience: fd.get("level") || "",
      message: fd.get("message") || "",
    }
    setError("")
    setStatus("sending")
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) throw new Error(json.error || "Something went wrong on our side.")
      setProgress(100)
      setStatus("success")
    } catch (err) {
      setProgress(0)
      setStatus("error")
      setError(`We couldn't save your enrollment. ${err.message} Please try again.`)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enroll-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal">
        <div className="modal-head">
          <div>
            <h2 id="enroll-title">Training enrollment</h2>
            <p>Takes about a minute</p>
          </div>
          <button className="x" type="button" aria-label="Close" onClick={onClose}>
            <Close />
          </button>
        </div>
        <div className="progress">
          <i style={{ width: `${progress}%` }} />
        </div>

        {status === "success" ? (
          <div className="success">
            <div className="tick">
              <Check />
            </div>
            <h3>You’re on the list</h3>
            <p>Thanks for enrolling. Our team will reach out soon with cohort details.</p>
            <button className="btn btn-ghost" type="button" style={{ marginTop: "1rem" }} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="modal-body" noValidate onSubmit={handleSubmit}>
            <div className="field">
              <input id="e-name" name="fullName" placeholder="Full name" required autoComplete="name" />
              <label htmlFor="e-name">Full name</label>
            </div>
            <div className="row">
              <div className="field">
                <input id="e-email" name="email" type="email" placeholder="Email" required autoComplete="email" />
                <label htmlFor="e-email">Email</label>
              </div>
              <div className="field">
                <input id="e-phone" name="phone" type="tel" placeholder="Phone" autoComplete="tel" />
                <label htmlFor="e-phone">Phone (optional)</label>
              </div>
            </div>

            <div>
              <p className="group-label">Training</p>
              <fieldset className="chips">
                <legend className="sr-only">Training</legend>
                {TRACKS.map((t) => (
                  <span key={t.id} style={{ display: "contents" }}>
                    <input
                      type="radio"
                      name="track"
                      id={`t-${t.id}`}
                      value={t.id}
                      checked={track === t.id}
                      onChange={() => setTrack(t.id)}
                    />
                    <label htmlFor={`t-${t.id}`}>{t.label}</label>
                  </span>
                ))}
              </fieldset>
            </div>

            {track === "other" && (
              <div className="field">
                <input id="e-other" name="customTraining" placeholder="Specialty" required />
                <label htmlFor="e-other">Your specialty (e.g. Cybersecurity, UI/UX)</label>
              </div>
            )}

            <div>
              <p className="group-label">Experience level</p>
              <fieldset className="chips">
                <legend className="sr-only">Experience level</legend>
                {LEVELS.map((l, i) => (
                  <span key={l.id} style={{ display: "contents" }}>
                    <input type="radio" name="level" id={`l-${l.id}`} value={l.id} defaultChecked={i === 0} />
                    <label htmlFor={`l-${l.id}`}>{l.label}</label>
                  </span>
                ))}
              </fieldset>
            </div>

            <div className="field">
              <textarea id="e-msg" name="message" placeholder="Message" rows={3} style={{ minHeight: 96 }} />
              <label htmlFor="e-msg">Anything we should know? (optional)</label>
            </div>

            {status === "error" && (
              <div className="form-msg is-error" role="alert">
                {error}
              </div>
            )}

            <button
              className="btn btn-primary"
              type="submit"
              disabled={status === "sending"}
              style={{ width: "100%", justifyContent: "center", "--h": "54px" }}
            >
              {status === "sending" ? "Submitting…" : "Submit enrollment"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}
