import { useEffect, useState } from 'react'
import ArrowIcon from './ArrowIcon'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#about')
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) setActiveHref(`#${visible.target.id}`)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Aparna Meshram home">
        <span className="brand-mark">AM</span>
        <span>Aparna Meshram</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeHref === item.href ? 'is-active' : ''}
            onClick={() => {
              setActiveHref(item.href)
              closeMenu()
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          className="nav-resume"
          href="https://example.com/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Resume
        </a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Let&apos;s talk <ArrowIcon />
        </a>
      </nav>
    </header>
  )
}

export default Navbar
