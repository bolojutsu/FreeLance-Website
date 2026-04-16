interface Service {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

const services: Service[] = [
  {
    icon: "⚡",
    title: "AI-Powered Applications",
    description:
      "Custom AI tools, chatbots, search assistants, and LLM integrations built with modern APIs and real-time data pipelines.",
    tags: ["OpenAI", "Tavily", "NLP", "Flask"],
  },
  {
    icon: "🌐",
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications with React frontends, Python backends, and cloud deployments on Vercel or similar platforms.",
    tags: ["React", "Flask", "Vercel", "REST APIs"],
  },
  {
    icon: "🦀",
    title: "Systems & Backend Engineering",
    description:
      "High-performance backend systems, API orchestration, gRPC bridges, and low-latency infrastructure using Rust and Python.",
    tags: ["Rust", "gRPC", "Python", "Concurrency"],
  },
  {
    icon: "📊",
    title: "Dashboards & Data Visualization",
    description:
      "Real-time analytics dashboards, market data displays, and live system monitoring UIs with clean, interactive interfaces.",
    tags: ["React", "Charts", "WebSockets", "APIs"],
  },
  {
    icon: "🔗",
    title: "API Development & Integration",
    description:
      "Build, document, and integrate third-party APIs. Proxy layers, rate limiting, authentication, and secure data handling.",
    tags: ["REST", "Proxy", "Auth", "Python"],
  },
  {
    icon: "🏗️",
    title: "Software Architecture & Consulting",
    description:
      "Design scalable, maintainable codebases with solid OOP principles, clean architecture, and performance considerations.",
    tags: ["OOP", "Java", "Design Patterns", "Code Review"],
  },
];

const Services = () => {
  return (
    <section id="services">
      <div className="container">
        <div className="reveal">
          <div className="section-label">What I Offer</div>
          <div className="section-title">Services</div>
          <p className="section-sub">
            From idea to deployment — I handle the full stack so you don't have to.
          </p>
        </div>

        <div className="services-grid reveal">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <span className="service-icon">{service.icon}</span>
              <div className="service-title">{service.title}</div>
              <p className="service-desc">{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
