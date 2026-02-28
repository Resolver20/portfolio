import './About.css';
import Tenure from './Tenure';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <span className="section-tag">About</span>
        <h2 className="section-title">A bit about me</h2>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a Backend Developer at Oracle Financial Services Software, where I build and maintain
            Spring Boot microservices that process millions of daily financial transactions. I specialize
            in ORM optimization, ISO 20022-compliant flows, and achieving high-performance backend systems.
          </p>
          <p>
            Beyond enterprise development, I enjoy building full-stack projects — from MERN stack
            LLM workflow tools to Django-based bookmark management systems. I'm certified in AWS
            Cloud Foundations and hold a Diamond certification from SmartInterviews for algorithmic problem-solving.
          </p>
          <a href="#contact" className="btn btn-primary">Let's Connect</a>
        </div>
        <div className="about-stats">
          <div className="stat">
            <Tenure startUtc="2023-08-01T00:00:00Z" label="Time at Oracle (since Aug 2023)" />
          </div>
          <div className="stat">
            <span className="stat-value">3M+</span>
            <span className="stat-label">Daily Transactions</span>
          </div>
          <div className="stat">
            <span className="stat-value">99.9%</span>
            <span className="stat-label">Service Uptime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
