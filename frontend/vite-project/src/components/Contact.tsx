import { useState } from "react";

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

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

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
          <div className="contact-form-box reveal">
            <div className="form-row">
              <label>Your Name</label>
              <input type="text" placeholder="Jane Smith" />
            </div>
            <div className="form-row">
              <label>Email Address</label>
              <input type="email" placeholder="jane@company.com" />
            </div>
            <div className="form-row">
              <label htmlFor="project-type">Project Type</label>
              <select id="project-type" name="projectType">
                <option>AI-Powered Application</option>
                <option>Full-Stack Web App</option>
                <option>Backend / Systems Work</option>
                <option>Dashboard / Data Visualization</option>
                <option>API Development</option>
                <option>Other / Consulting</option>
              </select>
            </div>
            <div className="form-row">
              <label>Tell me about your project</label>
              <textarea placeholder="What are you building? What's the timeline and budget?" />
            </div>
            <button
              className="form-submit"
              disabled={submitted}
              onClick={() => setSubmitted(true)}
            >
              {submitted ? "Message Sent ✓" : "Send Message →"}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
