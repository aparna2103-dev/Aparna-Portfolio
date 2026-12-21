const skillGroups = [
  {
    number: '01',
    title: 'Cloud & infrastructure',
    skills: ['AWS', 'Azure', 'Terraform', 'Linux', 'Networking'],
  },
  {
    number: '02',
    title: 'Containers & orchestration',
    skills: ['Docker', 'Kubernetes', 'Helm', 'Container registries'],
  },
  {
    number: '03',
    title: 'CI/CD & automation',
    skills: ['Jenkins', 'GitHub Actions', 'Git', 'Bash', 'Python'],
  },
  {
    number: '04',
    title: 'Monitoring & reliability',
    skills: ['Prometheus', 'Grafana', 'CloudWatch', 'Logging', 'Alerting'],
  },
]

function Skills() {
  return (
    <section className="skills-section section-spacing" id="skills">
      <div className="section-wrap">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">TOOLS OF THE TRADE</p>
            <h2>A toolkit for <span>better flow.</span></h2>
          </div>
          <p className="heading-note">
            From infrastructure provisioning to production visibility, these are the tools I
            use to turn repeatable processes into reliable outcomes.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <span className="card-number">{group.number}</span>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
