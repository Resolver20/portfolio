import './Projects.css';

const projects = [
  {
    title: 'Neuro Flow',
    description: 'Designed and implemented a MERN stack web application to construct and visualize LLM workflows using a drag-and-drop interface, resulting in a 30% faster setup time for workflows compared to traditional methods. Architected detailed graphical workflows to enhance query-response transparency and mitigate LLM hallucinations, improving model accuracy scores by 15% and reducing response latency by 20ms.',
    tags: ['ReactJS', 'MongoDB', 'ExpressJS', 'NodeJS', 'Vercel', 'Git', 'GroqCloud'],
    github: 'https://github.com/Resolver20/LLMPlayGround',
  },
  {
    title: 'Cura Links',
    description: 'Developed a server-side application to efficiently manage and structure user-submitted bookmarks enriched with metadata, improving user access to content. Enhanced user experience with intuitive navigation and accelerated search efficiency by 50% using trigram-based querying in PostgreSQL.',
    tags: ['Django', 'PostgreSQL', 'Python', 'HTML5', 'SASS', 'Git'],
    github: 'https://github.com/Resolver20/Collections',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <span className="section-tag">Projects</span>
        <h2 className="section-title">Things I've built</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  View on GitHub →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
