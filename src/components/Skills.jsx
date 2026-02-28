import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['C', 'Core Java', 'Python', 'SQL', 'HTML4', 'CSS', 'JavaScript'],
  },
  {
    title: 'Frameworks',
    skills: ['React.js', 'Bootstrap', 'Spring Boot Java'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'Oracle SQL Developer', 'MongoDB (NoSQL)'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Oracle WebLogic Server', 'Kafka', 'AWS', 'Git', 'GitHub', 'Maven'],
  },
  {
    title: 'Technical Exposure',
    skills: ['Spring Boot Microservices', 'Conductor', 'Eureka', 'Config', 'Orchestrator'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <span className="section-tag">Skills</span>
        <h2 className="section-title">What I work with</h2>
      </div>
      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.title} className="skill-category">
            <h3>{category.title}</h3>
            <ul>
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
