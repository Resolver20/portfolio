import './Experience.css';
import Tenure from './Tenure';

const experience = [
  {
    company: 'Oracle Financial Services Software',
    role: 'Backend Developer - Associate Consultant',
    location: 'Hyderabad, Telangana',
    period: 'Aug 2023 – Present',
    achievements: [
      'Engineered and maintained Spring Boot microservices supporting ISO 20022-compliant transaction flows, improving backend performance by 40% and sustaining 99.9% uptime across SIT, UAT, and PROD environments.',
      'Led ORM optimization and PatchSet deployments, reducing average query latency by 90% and achieving near-zero downtime during production releases.',
      'Built and enhanced Spring Boot microservices to process 3M+ daily financial transactions, improving backend scalability and achieving 99.9% service uptime.',
      'Implemented optimized Hibernate/JPA persistence layers over JDBC, reducing average query response time by 90% and standardizing data models across 40+ services.',
      'Performed XSD-to-Java transformations and service retrofitting to support regulatory and schema updates, cutting post-deployment defects by 20% while maintaining full backward compatibility.',
      'Developed scalable backend message-processing logic in Java and enforced business rules via targeted JavaScript field restrictions, reducing manual validation effort by 30%.',
      'Conducted structured code reviews and performance tuning, lowering technical debt and improving code maintainability scores in SonarQube by 25%.',
      'Delivered high-priority Java-based backend solutions for urgent client requests, integrating with complex database objects under tight deadlines while maintaining full functional accuracy.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <span className="section-tag">Experience</span>
        <h2 className="section-title">Professional Experience</h2>
      </div>
      <div className="experience-list">
        {experience.map((job) => (
          <article key={job.company} className="experience-card">
            <div className="experience-header">
              <div>
                <h3>{job.company}</h3>
                <p className="experience-role">{job.role}</p>
                <p className="experience-location">{job.location}</p>
              </div>
              <span className="experience-period">{job.period}</span>
            </div>
            <div className="experience-tenure">
              <Tenure startUtc="2023-08-01T00:00:00Z" label="Tenure (live)" />
            </div>
            <ul className="experience-achievements">
              {job.achievements.map((achievement, i) => (
                <li key={i}>{achievement}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
