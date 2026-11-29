"use client"

import { useState } from "react"
import { ArrowRight, Check } from "./icons"

export default function Contact() {
  const [status, setStatus] = useState("idle") // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const fd = new FormData(form)
    // /api/contact writes name, email, phone, message to the "Contact" sheet; the subject rides along in the message.
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: "",
      message: `Subject: ${fd.get("subject")}\n\n${fd.get("message")}`,
    }
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) throw new Error(json.error || "Request failed")
      form.reset()
      setStatus("success")
      setTimeout(() => setStatus("idle"), 6000)
    } catch {
      setStatus("error")
    }
  }

  return (
    <section className="sec" id="contact" aria-labelledby="c-title">
      <div className="wrap contact-grid">
        <div data-reveal>
          <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
            Contact
          </p>
          <h2 className="h2" id="c-title">
            Let’s build <b>something smart</b>
          </h2>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Have a question or want to work with us? Send a message and we’ll respond as soon as possible.
          </p>
          <dl className="info">
            <div>
              <dt>Response time</dt>
              <dd>Within 1 business day</dd>
            </div>
            <div>
              <dt>For</dt>
              <dd>Projects, partnerships, training</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Nigeria · working worldwide</dd>
            </div>
          </dl>
        </div>

        <form className="form" data-reveal noValidate onSubmit={handleSubmit}>
          <div className="form-head">
            <span>&gt; new_message</span>
            <span>
              Reply <b>&lt; 24h</b>
            </span>
          </div>
          <div className="row">
            <div className="field">
              <input id="c-name" name="name" placeholder="Name" required autoComplete="name" />
              <label htmlFor="c-name">Name</label>
            </div>
            <div className="field">
              <input id="c-email" name="email" type="email" placeholder="Email" required autoComplete="email" />
              <label htmlFor="c-email">Email</label>
            </div>
          </div>
          <div className="field">
            <input id="c-subject" name="subject" placeholder="Subject" required />
            <label htmlFor="c-subject">What is this about?</label>
          </div>
          <div className="field">
            <textarea id="c-msg" name="message" placeholder="Message" rows={5} required />
            <label htmlFor="c-msg">Your message</label>
          </div>

          {status === "success" && (
            <div className="form-msg" role="status">
              <Check width={18} height={18} />
              Message sent. We’ll be in touch within 1 business day.
            </div>
          )}
          {status === "error" && (
            <div className="form-msg is-error" role="alert">
              We couldn’t send your message. Check your connection and try again.
            </div>
          )}

          <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"} <ArrowRight />
          </button>
        </form>
      </div>
    </section>
  )
}
