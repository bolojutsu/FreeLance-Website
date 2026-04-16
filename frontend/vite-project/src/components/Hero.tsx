const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-tag">Available for freelance work</div>

          <h1>
            <span className="line1">Full-Stack</span>
            <br />
            <span className="line2">Engineer &</span>
            <br />
            <span className="line3">AI Builder.</span>
          </h1>

          <p className="hero-desc">
            I build fast, intelligent software — from AI-powered web apps to
            systems-level infrastructure. Based in the Bronx, delivering globally.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary">Start a Project →</a>
            <a href="#projects" className="btn-outline">View My Work</a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="stat-num">4<span>+</span></div>
              <div className="stat-label">Live Projects</div>
            </div>
            <div>
              <div className="stat-num">5<span>+</span></div>
              <div className="stat-label">Languages</div>
            </div>
            <div>
              <div className="stat-num">3.5</div>
              <div className="stat-label">GPA @ CUNY Lehman</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
