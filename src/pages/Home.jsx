function Inicio() {
  return (
    <div className="page home-page">
      <section className="hero">
        <p className="eyebrow">Infraestructura moderna, simplificada</p>
        <h1>TÍTULO MODIFICADO</h1>
        <p className="hero-copy">
          Acme Cloud ayuda a los equipos a lanzar más rápido con alojamiento seguro, análisis procesables y soporte de guante blanco.
        </p>
        <div className="hero-actions">
          <button type="button" className="primary-btn">
            Pruébelo gratis
          </button>
          <button type="button" className="secondary-btn">
            Reserve una demostración
          </button>
        </div>
      </section>

      <section className="feature-grid">
        <article className="feature-card">
          <h3>Implementaciones rápidas.</h3>
          <p>Envía actualizaciones a todo el mundo en cuestión de minutos con nuestra plataforma de vanguardia.</p>
        </article>
        <article className="feature-card">
          <h3>Seguridad integrada</h3>
          <p>Proteja su aplicación con SSL automático, copias de seguridad y monitoreo.</p>
        </article>
        <article className="feature-card">
          <h3>Información en tiempo real</h3>
          <p>Comprende el tráfico, el uso y el crecimiento desde un panel limpio.</p>
        </article>
      </section>
    </div>
  )
}

export default Home
