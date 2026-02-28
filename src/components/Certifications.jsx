import './Certifications.css';

const certifications = [
  {
    provider: 'AWS Academy',
    title: 'Cloud Foundations',
    description: 'Certified in Cloud Foundations, with hands-on experience in AWS services like EC2 and S3.',
    link: 'https://www.credly.com/badges/0beef200-61d8-469b-9467-fcff49adc9a4?source=linked_in_profile',
  },
  {
    provider: 'Coursera',
    title: 'Web Development & Responsive Design',
    description: 'Completed courses on Responsive Design and web development fundamentals.',
    link: 'https://www.coursera.org/account/accomplishments/certificate/P5V3574HGSL9',
  },
  {
    provider: 'Coursera',
    title: 'Algorithm Optimization',
    description: 'Completed course on Algorithm Optimization.',
    link: 'https://www.coursera.org/account/accomplishments/certificate/RKVJ25FP4Y5R',
  },
  {
    provider: 'SmartInterviews',
    title: 'Diamond Certification',
    description: 'Achieved Diamond Certification for solving advanced algorithmic challenges.',
    link: 'https://smartinterviews.in/certificate/0d64e97c',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <div className="section-header">
        <span className="section-tag">Certifications</span>
        <h2 className="section-title">Credentials</h2>
      </div>
      <div className="certifications-grid">
        {certifications.map((cert) => (
          <article key={cert.provider + cert.title} className="cert-card">
            <span className="cert-provider">{cert.provider}</span>
            <h3>{cert.title}</h3>
            <p>{cert.description}</p>
            {cert.link && (
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                View credential →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
