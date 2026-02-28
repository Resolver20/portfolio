import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">Aasrith Vakulabharanam</h1>
        <p className="hero-title">Backend Developer & Associate Consultant</p>
        <p className="hero-description">
          I engineer scalable Spring Boot microservices and build full-stack applications.
          Based in Hyderabad, Telangana — always ready to solve complex technical challenges.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-orb"></div>
      </div>
    </section>
  );
}
