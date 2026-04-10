import './App.css'

const navLinks = ['About', 'Features', 'Process', 'Contact']

const featureCards = [
  {
    title: 'Fast Turnaround',
    description:
      'Production-ready interfaces delivered quickly with attention to detail and code quality.',
  },
  {
    title: 'Responsive by Default',
    description:
      'Every section adapts across mobile, tablet, and desktop without breaking visual hierarchy.',
  },
  {
    title: 'Reusable Components',
    description:
      'Structured, scalable React components that are easy to maintain and extend.',
  },
]

const processSteps = [
  {
    id: '01',
    title: 'Design Analysis',
    text: 'Break down layout, typography, spacing, and behavior directly from the design file.',
  },
  {
    id: '02',
    title: 'Component Planning',
    text: 'Convert sections into reusable React blocks and set up a scalable folder structure.',
  },
  {
    id: '03',
    title: 'Build + Polish',
    text: 'Implement responsive UI and refine visual details to closely match the expected design.',
  },
]

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <p className="brand">Intern UI Build</p>
        <nav aria-label="Primary" className="nav-links">
          {navLinks.map((item) => (
            <a key={item} href="#" className="nav-link">
              {item}
            </a>
          ))}
        </nav>
        <button className="btn btn-ghost" type="button">
          Let&apos;s Talk
        </button>
      </header>

      <main>
        <section className="hero-section">
          <p className="eyebrow">React Assignment</p>
          <h1>Pixel-perfect frontend execution from design to deployment.</h1>
          <p className="hero-copy">
            A clean, responsive implementation focused on spacing, typography,
            component reusability, and production-ready code.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" type="button">
              View Work
            </button>
            <button className="btn btn-secondary" type="button">
              Contact Me
            </button>
          </div>
        </section>

        <section className="feature-grid" aria-label="Feature highlights">
          {featureCards.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="process-section" aria-label="Implementation process">
          <div className="section-heading">
            <p className="eyebrow">Workflow</p>
            <h2>How this assignment is built</h2>
          </div>
          <div className="timeline">
            {processSteps.map((step) => (
              <article key={step.id} className="timeline-item">
                <span className="step-id">{step.id}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <h2>Docker-ready submission included.</h2>
          <p>
            Containerized setup ensures the project runs consistently in any
            environment.
          </p>
          <button className="btn btn-primary" type="button">
            Run With Docker
          </button>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Frontend Assignment</p>
        <p>Built using React + Vite</p>
      </footer>
    </div>
  )
}

export default App
