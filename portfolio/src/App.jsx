import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Project from './components/Project'
import Skills from './components/Skills'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <section className="intro-band">
          <div className="section-wrap intro-band-inner">
            <span className="section-kicker">MY APPROACH</span>
            <p>
              Less manual work. Smoother releases. <span>More time for teams to build.</span>
            </p>
            <span className="intro-spark" aria-hidden="true">✳</span>
          </div>
        </section>
        <About />
        <Skills />
        <Project />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
