function Home() {
  return (
    <div className="bg-dark text-light min-vh-100 d-flex flex-column">
      {/* Hero */}
      <header className="text-center py-5 position-relative bg-dark">
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background: "linear-gradient(to bottom, #000000e6, #000000e6)",
            zIndex: -1,
          }}
        />
        <div className="container py-5">
          <h1 className="display-3 fw-bold">Cromos de la Liga</h1>
          <p className="lead">
            Colecciona tus jugadores favoritos, intercambia con otros fans y completa tu álbum.
          </p>
        </div>
      </header>

      {/* Cromos destacados */}
      <section className="container my-5 bg-dark">
        <h2 className="text-center mb-4">Cromos Destacados</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card bg-secondary text-white h-100 shadow-lg border-0 text-center">
              <div className="card-body">
                <h5 className="card-title fw-bold">⚽ Vinícius Jr.</h5>
                <p className="card-text">Cromo especial del Real Madrid.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-secondary text-white h-100 shadow-lg border-0 text-center">
              <div className="card-body">
                <h5 className="card-title fw-bold">🔥 Robert Lewandowski</h5>
                <p className="card-text">Cromo estrella del FC Barcelona.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-secondary text-white h-100 shadow-lg border-0 text-center">
              <div className="card-body">
                <h5 className="card-title fw-bold">🛡️ Antoine Griezmann</h5>
                <p className="card-text">Cromo destacado del Atlético de Madrid.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="container my-5 text-center bg-dark">
        <h2 className="mb-4">Cómo Funciona</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="p-4 border rounded bg-secondary text-white h-100 shadow-sm">
              <h5 className="fw-bold">📥 Colecciona</h5>
              <p>Consigue cromos de los equipos de La Liga y guarda tus favoritos.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded bg-secondary text-white h-100 shadow-sm">
              <h5 className="fw-bold">🤝 Intercambia</h5>
              <p>Conoce a otros coleccionistas y cambia cromos repetidos.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded bg-secondary text-white h-100 shadow-sm">
              <h5 className="fw-bold">🏟️ Queda en persona</h5>
              <p>Organiza encuentros para intercambiar y compartir la pasión por el fútbol.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center text-muted py-4 mt-auto">
        <div className="container">
          <p className="mb-1">
            © 2025 <span className="fw-bold text-light">Colección de Cromos</span>
          </p>
          <small>
            Diseñado para los fans de La Liga ⚽ | Comparte, intercambia y disfruta
          </small>
        </div>
      </footer>
    </div>
  );
}

export default Home;
