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
          I'm a passionate DevOps Engineer with over 4 years of experience in IT infrastructure,
           cloud technologies, automation, and system operations. My journey began with a strong 
           foundation in Computer Science, and ever since, 
           I've been fascinated by how DevOps practices bridge the gap between 
           development and operations to deliver reliable, scalable, and efficient solutions.
        </p>
        <p>
          At Infosys, I've had the opportunity to work on real-world projects involving 
          infrastructure management, network operations, cloud platforms like AWS and Azure, and
           troubleshooting complex production environments. My technical expertise includes Linux,
            Git, Docker, Jenkins, CI/CD pipelines, networking, and monitoring tools. 
            I enjoy automating repetitive tasks, optimizing infrastructure performance,
             and ensuring seamless application deployments.
        </p>
        <p>
          My passion lies in building scalable, secure, and highly available infrastructure while
           improving operational efficiency through automation and continuous improvement. 
           Whether it's implementing CI/CD pipelines, managing cloud resources, monitoring 
           system performance, or resolving critical production incidents, I strive to deliver reliable and
            efficient solutions. I'm continuously exploring emerging DevOps technologies, including
             Kubernetes, Terraform, Infrastructure as Code (IaC), and cloud-native solutions,
              to enhance my skills and contribute to modern software delivery
        </p>

        <a className="inline-link" href="#contact">Have a project in mind? <ArrowIcon /></a>
      </div>
    </section>
  )
}

export default About
