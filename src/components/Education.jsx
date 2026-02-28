import './Education.css';

const education = [
  {
    institution: 'BV Raju Institute of Technology',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    details: 'CGPA: 8.38',
    location: 'Narsapur, Telangana',
    period: 'Aug 2019 – May 2023',
  },
];

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="section-header">
        <span className="section-tag">Education</span>
        <h2 className="section-title">Academic Background</h2>
      </div>
      <div className="education-list">
        {education.map((edu) => (
          <article key={edu.institution} className="education-card">
            <h3>{edu.institution}</h3>
            <p className="education-degree">{edu.degree}</p>
            <p className="education-details">{edu.details}</p>
            <p className="education-location">{edu.location}</p>
            <span className="education-period">{edu.period}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
