function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <p className="eyebrow">Modern Infrastructure, Simplified</p>
        <h1>Scale your business with confidence.</h1>
        <p className="hero-copy">
          Acme Cloud helps teams launch faster with secure hosting, actionable
          analytics, and white-glove support.
        </p>
        <div className="hero-actions">
          <button type="button" className="primary-btn">
            Start Free Trial
          </button>
          <button type="button" className="secondary-btn">
            Book a Demo
          </button>
        </div>
      </section>

      <section className="feature-grid">
        <article className="feature-card">
          <h3>Fast Deployments</h3>
          <p>Ship updates globally in minutes with our edge-first platform.</p>
        </article>
        <article className="feature-card">
          <h3>Built-in Security</h3>
          <p>Protect your app with automatic SSL, backups, and monitoring.</p>
        </article>
        <article className="feature-card">
          <h3>Realtime Insights</h3>
          <p>Understand traffic, usage, and growth from one clean dashboard.</p>
        </article>
      </section>
    </div>
  )
}

export default Home
