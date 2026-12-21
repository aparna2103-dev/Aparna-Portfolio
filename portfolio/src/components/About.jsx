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
          I&apos;m a DevOps Engineer with 4 years of experience helping teams build dependable
          cloud environments and delivery workflows.
        </p>
        <p>
          I enjoy connecting development and operations: automating infrastructure, improving
          CI/CD pipelines, and making systems easier to observe and support. I bring a
          practical, collaborative mindset to every stage, from a developer&apos;s first commit
          through deployment and production monitoring.
        </p>
        <a className="inline-link" href="#contact">Have a project in mind? <ArrowIcon /></a>
      </div>
    </section>
  )
}

export default About
