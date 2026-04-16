const Nav = () => {
  return (
    <nav>
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          DM<span>.</span>
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
