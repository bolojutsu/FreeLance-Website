interface Project {
  period: string;
  category: string;
  name: string;
  description: string;
  tech: string[];
  href?: string;
}

const projects: Project[] = [
  {
    period: "Spring 2026",
    category: "Systems / AI",
    name: "Enterprise AI Gateway",
    description:
      "High-concurrency orchestration system in Rust bridging system infrastructure with Python AI logic. Achieved 30% latency reduction in LLM interactions via a polyglot gRPC bridge and live analytics dashboard.",
    tech: ["Rust", "Python", "gRPC", "React", "LLM"],
    href: "https://github.com/bolojutsu/Enterprise-AI-Gateway",
  },
  {
    period: "Winter 2025",
    category: "FinTech",
    name: "Crypto Price Predictor",
    description:
      "Crypto market forecasting app with a custom prediction algorithm in Flask, real-time CoinGecko API data, a React state dashboard, and a secure API proxy for high-frequency requests.",
    tech: ["Flask", "React", "CoinGecko API", "Vercel"],
    href: "https://crypto-price-predictor.vercel.app/",
  },
  {
    period: "Summer 2025",
    category: "AI / Search",
    name: "Context-Aware AI Assistant",
    description:
      "Q&A assistant powered by Tavily Search API with conversation history, automated follow-up detection, and NLP-refined queries for accurate real-time information retrieval.",
    tech: ["Tavily API", "NLP", "React", "Vercel"],
    href: "https://tavily-ai.vercel.app/",
  },
  {
    period: "Fall 2025",
    category: "Backend / Java",
    name: "Data Management Systems",
    description:
      "Bank Management System using dynamic arrays and Hospital Management System using a custom linked list — both modeled with advanced OOP: inheritance, polymorphism, and custom data structures.",
    tech: ["Java", "OOP", "Data Structures", "Linked Lists"],
    href: "https://github.com/bolojutsu/Hospital-Management-System"
  },
  {
    period: "Fall 2025",
    category: "Web-Design",
    name: "Space Tourisum Website",
    description: "",
    tech: ["Vite/React", "Vercel", "CSS"],
    href: "https://space-tourism-website-chi-nine.vercel.app/"
  },


];

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Recent Work</div>
          <div className="section-title">Featured Projects</div>
          <p className="section-sub">Real shipped products — not just side projects.</p>
        </div>

        <div className="projects-list">
          {projects.map((project) => {
            const Tag = project.href ? "a" : "div";
            const linkProps = project.href
              ? { href: project.href, target: "_blank", rel: "noreferrer" }
              : { style: { cursor: "default" } };

            return (
              <Tag className="project-item reveal" key={project.name} {...(linkProps as any)}>
                <div>
                  <div className="project-meta">
                    {project.period} · {project.category}
                  </div>
                  <div className="project-name">{project.name}</div>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div
                  className="project-arrow"
                  style={!project.href ? { color: "var(--border)" } : undefined}
                >
                  {project.href ? "↗" : "—"}
                </div>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
