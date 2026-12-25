import ArrowIcon from './ArrowIcon'

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> DEVOPS ENGINEER · 4 YEARS EXPERIENCE</p>
        <h1>
          I build the
          <br />
          <span>systems behind</span>
          <br />
          great software.
        </h1>
        <p className="hero-intro">
          Hi, I&apos;m Aparna Meshram, a DevOps Engineer focused on cloud infrastructure,
          automation, CI/CD, and production reliability.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowIcon />
          </a>
          <a
            className="button button-secondary"
            href="https://example.com/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View resume
          </a>
        </div>
        <div className="hero-meta">
          <span><strong>4+</strong> years in DevOps</span>
          <span className="meta-divider" />
          <span>Cloud · CI/CD · Reliability</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="DevOps workflow illustration">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-core">
          <span className="core-initials">AM</span>
          <span className="core-caption">BUILD · SHIP · SCALE</span>
        </div>
        <div className="orbit-node node-cloud"><span>☁</span><small>CLOUD</small></div>
        <div className="orbit-node node-code"><span>{'{ }'}</span><small>IaC</small></div>
        <div className="orbit-node node-ship"><span>↗</span><small>DELIVERY</small></div>
        <div className="visual-label label-top">AUTOMATION FIRST</div>
        <div className="visual-label label-bottom">RELIABILITY ALWAYS</div>
      </div>
    </section>
  )
}

export default Hero
