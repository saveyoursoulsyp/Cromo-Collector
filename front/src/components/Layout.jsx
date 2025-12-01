import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <Navbar />

      {/* Contenido principal */}
      <main className="flex-grow-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-4 mt-auto shadow-lg">
        <div className="container">
          <p className="mb-1">
            © {new Date().getFullYear()}{" "}
            <span className="fw-bold">Colección de Cromos</span>
          </p>

          <div className="mt-2">
            <a href="#" className="me-3 text-decoration-none">
              Privacidad
            </a>
            <a href="#" className="me-3 text-decoration-none">
              Términos
            </a>
            <a href="#" className="text-decoration-none">
              Contacto
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
