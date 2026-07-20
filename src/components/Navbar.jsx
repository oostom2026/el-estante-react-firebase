export default function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#inicio">
        <span className="navbar__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path
              d="M12 6c-2-1.6-5-2-8-1.2v12.6c3-.8 6-.4 8 1.2 2-1.6 5-2 8-1.2V4.8C17 4 14 4.4 12 6z"
              fill="currentColor"
            />
          </svg>
        </span>
        El Estante
      </a>
      <nav className="navbar__links" aria-label="Navegación principal">
        <a href="#catalogo">Catálogo</a>
        <a href="#agregar">Agregar libro</a>
        <a href="#proposito">Proyecto</a>
      </nav>
    </header>
  );
}
