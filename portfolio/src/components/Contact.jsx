import ArrowIcon from './ArrowIcon'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <div>
          <p className="eyebrow">LET&apos;S BUILD SOMETHING SOLID</p>
          <h2>Good systems start<br />with a <span>conversation.</span></h2>
          <p className="contact-copy">
            Have a role, a challenge, or an idea to discuss? I&apos;d love to hear from you.
          </p>
        </div>
        <div className="contact-card">
          <a href="mailto:aparnameshram2111@gmail.com" className="contact-row">
            <span className="contact-icon" aria-hidden="true">@</span>
            <span><small>EMAIL ME</small>aparnameshram2111@gmail.com</span>
            <ArrowIcon />
          </a>
          <a href="tel:+917066796481" className="contact-row">
            <span className="contact-icon" aria-hidden="true">↗</span>
            <span><small>CALL ME</small>+91 70667 96481</span>
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
