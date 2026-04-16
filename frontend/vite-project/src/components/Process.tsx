interface Step {
  num: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    num: "01",
    title: "Discovery",
    description:
      "We align on goals, scope, timeline, and what success looks like for your project.",
  },
  {
    num: "02",
    title: "Architecture",
    description:
      "I design the technical approach — stack choices, system design, and data flow.",
  },
  {
    num: "03",
    title: "Build & Iterate",
    description:
      "Rapid development with regular check-ins. You see progress, not just a final reveal.",
  },
  {
    num: "04",
    title: "Ship & Support",
    description:
      "Deploy, hand off clean documentation, and provide post-launch support.",
  },
];

const Process = () => {
  return (
    <section>
      <div className="container">
        <div className="reveal">
          <div className="section-label">How I Work</div>
          <div className="section-title">The Process</div>
          <p className="section-sub">Simple, transparent, and results-focused.</p>
        </div>

        <div className="process-steps reveal">
          {steps.map((step) => (
            <div className="step" key={step.num}>
              <span className="step-num">{step.num}</span>
              <div className="step-title">{step.title}</div>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
