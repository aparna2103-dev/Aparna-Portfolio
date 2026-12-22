import ArrowIcon from './ArrowIcon'

function About() {
  return (
    <section className="about-section section-wrap section-spacing" id="about">
      <div className="section-heading">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>Making complex infrastructure<br /><span>feel simple.</span></h2>
      </div>
      <div className="about-content">
        <p className="about-lead">
          DevOps Engineer with over 4 years of experience designing reliable infrastructure,
          automating delivery workflows, and supporting high-performance IT environments.
        </p>
        <p>
          Skilled in AWS and Azure, Linux administration, networking, Docker, Jenkins,
          Git, CI/CD, and monitoring, I help teams reduce manual effort and move code from
          development to production securely and consistently.
        </p>
        <p>
          At Infosys, I work across infrastructure operations and production support, with a
          focus on automation, incident resolution, system reliability, and scalable cloud-native
          solutions. I continuously strengthen my expertise in Kubernetes, Terraform, and
          Infrastructure as Code.
        </p>
        <a className="inline-link" href="#contact">Have a project in mind? <ArrowIcon /></a>
      </div>
    </section>
  )
}

export default About
