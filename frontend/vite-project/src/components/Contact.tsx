import { useState } from "react";
import { submitContact } from "../contact";

interface ContactLink {
  icon: string;
  label: string;
  href: string;
}

const contactLinks: ContactLink[] = [
  {
    icon: "✉",
    label: "Devin.mateo@lc.cuny.edu",
    href: "mailto:Devin.mateo@lc.cuny.edu",
  },
  {
    icon: "📱",
    label: "(917) 710-7030",
    href: "tel:9177107030",
  },
  {
    icon: "💼",
    label: "linkedin.com/in/devin-mateo",
    href: "https://www.linkedin.com/in/devin-mateo",
  },
  {
    icon: "⌥",
    label: "github.com/bolojutsu",
    href: "https://github.com/bolojutsu",
  },
];

const PROJECT_TYPES = [
  "AI-Powered Application",
  "Full-Stack Web App",
  "Backend / Systems Work",
  "Dashboard / Data Visualization",
  "API Development",
  "Other / Consulting",
] as const;

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locked = submitted || submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    setError(null);
    setSubmitting(true);
    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        projectType,
        message: message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-wrapper">

          {/* Left: info */}
          <div className="contact-info reveal">
            <div className="section-label">Get in Touch</div>
            <h2>
              Let's build something <span>great</span> together.
            </h2>
            <p>
              Have a project in mind? I'm available for freelance work, short
              contracts, and consulting. Let's talk about what you need.
            </p>
            <div className="contact-links">
              {contactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="contact-link"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span className="contact-link-icon">{link.icon}</span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <form className="contact-form-box reveal" onSubmit={handleSubmit} noValidate>
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            <div className="form-row">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Jane Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={locked}
                autoComplete="name"
              />
            </div>
            <div className="form-row">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="jane@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={locked}
                autoComplete="email"
              />
            </div>
            <div className="form-row">
              <label htmlFor="project-type">Project Type</label>
              <select
                id="project-type"
                name="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                required
                disabled={locked}
              >
                {PROJECT_TYPES.map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <label htmlFor="contact-message">Tell me about your project</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="What are you building? What's the timeline and budget?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={locked}
              />
            </div>
            <button
              type="submit"
              className="form-submit"
              disabled={locked}
            >
              {submitted
                ? "Message Sent ✓"
                : submitting
                  ? "Sending…"
                  : "Send Message →"}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
