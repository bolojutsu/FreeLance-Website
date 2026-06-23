interface SkillGroup {
  title: string;
  pills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    pills: ["Python", "Rust", "Java", "JavaScript", "HTML", "CSS", "TypeScript"],
  },
  {
    title: "Frameworks & Libraries",
    pills: ["React", "Flask", "gRPC", "REST APIs", "WebSockets", "Axum", "Stripe"],
  },
  {
    title: "Dev Tools & Platforms",
    pills: ["VS Code", "Cursor", "Eclipse", "Git / GitHub", "Vercel", "SQLite", "Protocol Buffers"],
  },
  {
    title: "Specializations",
    pills: [
      "LLM Integration",
      "NLP",
      "Systems Design",
      "Data Structures",
      "API Design",
      "Real-time Data",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Technical Arsenal</div>
          <div className="section-title">Skills & Tools</div>
          <p className="section-sub">The stack I ship with.</p>
        </div>

        <div className="skills-wrapper reveal">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <div className="skill-group-title">{group.title}</div>
              <div className="skill-pills">
                {group.pills.map((pill) => (
                  <span className="pill" key={pill}>{pill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
