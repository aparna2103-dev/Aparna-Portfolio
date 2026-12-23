import ArrowIcon from './ArrowIcon'

const highlights = [
  { title: 'AWS', detail: 'Cloud infrastructure' },
  { title: 'Linux', detail: 'System administration' },
  { title: 'Docker + Kubernetes', detail: 'Containers & orchestration' },
  { title: 'Jenkins', detail: 'CI/CD automation' },
  { title: 'Terraform', detail: 'Infrastructure as Code' },
  { title: 'Application delivery', detail: 'Deployment & troubleshooting' },
  { title: 'Infrastructure automation', detail: 'Reliability & operations' },
]

function About() {
  return (
    <section className="about-section section-wrap section-spacing" id="about">
      <div className="about-profile">
        <div
          className="profile-image-placeholder"
          role="img"
          aria-label="Profile image placeholder for Aparna Meshram"
        >
          <span className="profile-image-orbit" aria-hidden="true" />
          <span className="profile-initials" aria-hidden="true">AM</span>
          <span className="profile-placeholder-label">PROFILE IMAGE</span>
        </div>
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h2>Making complex infrastructure <span>feel reliable.</span></h2>
        </div>
      </div>

      <div className="about-content">
        <p className="about-lead">
          I&apos;m Aparna Meshram, a DevOps Engineer with 3–5 years of experience across cloud
          infrastructure, application delivery, and IT operations. I enjoy making systems
          easier to deploy, support, and maintain.
        </p>
        <p>
          My technical experience and interests include AWS cloud infrastructure and Linux
          administration, along with Docker and Kubernetes for containerization and
          orchestration. I&apos;m also interested in using Jenkins for CI/CD automation and
          Terraform to manage infrastructure as code.
        </p>
        <p>
          I value practical automation, dependable deployments, and infrastructure reliability.
          Troubleshooting applications and systems is an important part of keeping delivery
          workflows clear and operations resilient.
        </p>

        <div className="about-highlights">
          <h3>Technical highlights</h3>
          <ul className="about-highlight-list">
            {highlights.map((highlight) => (
              <li className="about-highlight" key={highlight.title}>
                <span>{highlight.title}</span>
                <small>{highlight.detail}</small>
              </li>
            ))}
          </ul>
        </div>

        <a className="inline-link" href="#contact">
          Have a project in mind? <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

export default About
