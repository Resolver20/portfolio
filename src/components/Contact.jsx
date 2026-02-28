import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-header">
        <span className="section-tag">Contact</span>
        <h2 className="section-title">Let's work together</h2>
      </div>
      <div className="contact-content">
        <p className="contact-text">
          I'm always open to new opportunities and interesting projects.
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>
        <a href="mailto:aasrithvakul@gmail.com" className="contact-email">
          aasrithvakul@gmail.com
        </a>
        <div className="contact-links">
          <a href="https://github.com/Resolver20" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            GitHub
          </a>
          <a href="https://linkedin.com/in/aasrithvakul" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            LinkedIn
          </a>
          <a href="https://twitter.com/aasrithvakul" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            Twitter
          </a>
        </div>
      </div>
      <footer className="footer">
        <p>Designed & built with care · Hyderabad, Telangana</p>
      </footer>
    </section>
  );
}
