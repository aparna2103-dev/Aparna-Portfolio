const projects = [
  {
    number: '01',
    title: 'Cloud infrastructure as code',
    description:
      'Provision reusable cloud environments with Terraform, keeping configuration consistent across development, staging, and production.',
    tags: ['Terraform', 'AWS / Azure', 'Linux'],
    icon: '⌘',
  },
  {
    number: '02',
    title: 'Container delivery pipeline',
    description:
      'Automate application build, test, image publishing, and Kubernetes deployment with a repeatable CI/CD workflow.',
    tags: ['Docker', 'Kubernetes', 'Jenkins'],
    icon: '⇄',
  },
  {
    number: '03',
    title: 'Observability foundation',
    description:
      'Bring service health into focus with practical dashboards, centralized logs, and alerts that help teams respond sooner.',
    tags: ['Prometheus', 'Grafana', 'CloudWatch'],
    icon: '⌁',
  },
]

function Project() {
  return (
    <section className="projects-section section-wrap section-spacing" id="projects">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Ideas into <span>infrastructure.</span></h2>
        </div>
        <p className="heading-note">
          A few examples of the systems and workflows I enjoy building.
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-card-top">
              <span className="project-icon" aria-hidden="true">{project.icon}</span>
              <span className="card-number">{project.number}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <span className="project-rule" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default Project
