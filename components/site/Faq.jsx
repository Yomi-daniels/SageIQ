// TODO(content): these answers are carried over from the old site and read like generic SaaS copy
// (free trial, payment plans). Replace with SageIQ's real answers before launch.
const FAQS = [
  {
    q: "What is this platform about?",
    a: "Our platform provides comprehensive solutions for managing your business efficiently. We offer tools for collaboration, analytics and automation to help you succeed.",
  },
  {
    q: "How do I get started?",
    a: "Sign up for an account, complete your profile and you’ll have access to all our features. Our onboarding guide walks you through everything.",
  },
  {
    q: "What payment options do you accept?",
    a: "We accept all major credit cards, PayPal and bank transfers, with monthly and annual billing options.",
  },
  {
    q: "Is there a free trial available?",
    a: "Yes. We offer a 14-day free trial with full access to all features. No credit card required.",
  },
  {
    q: "How can I contact support?",
    a: "Reach our support team by email, live chat or phone. We’re available 24/7.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "You can change your plan at any time. Changes take effect immediately and we adjust your billing accordingly.",
  },
]

export default function Faq() {
  return (
    <section className="sec faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-side" data-reveal>
          <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
            FAQ
          </p>
          <h2 className="h2" id="faq-title">
            Questions, <b>answered</b>
          </h2>
          <p className="lede">Can’t find what you need? Our team replies to every message.</p>
          <a className="btn btn-ghost" href="#contact">
            Ask a question
          </a>
        </div>
        <div className="faq-list" data-reveal>
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span className="pm" aria-hidden="true" />
              </summary>
              <p className="ans">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
