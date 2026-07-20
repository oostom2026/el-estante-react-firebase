export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__copy">
        <p className="hero__eyebrow">Catálogo digital · lectura comunitaria</p>
        <h1 className="hero__title">
          Un estante compartido para las historias que valen la pena
        </h1>
        <p className="hero__subtitle">
          El Estante es una biblioteca en vivo: cada libro que agregas queda
          disponible al instante para toda la comunidad, con su propia ficha
          de catálogo, calificación y sinopsis.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#catalogo">
            Explorar el catálogo
          </a>
          <a className="btn btn--ghost" href="#agregar">
            Agregar un libro
          </a>
        </div>
      </div>

      <div className="hero__art" aria-hidden="true">
        <svg viewBox="0 0 360 300" className="hero__svg">
          <ellipse cx="180" cy="268" rx="150" ry="16" fill="var(--color-shadow)" />

          {/* pila de libros */}
          <rect x="70" y="220" width="220" height="26" rx="4" fill="var(--color-primary)" />
          <rect x="90" y="192" width="180" height="26" rx="4" fill="var(--color-accent)" />
          <rect x="60" y="164" width="200" height="26" rx="4" fill="var(--color-stamp)" />
          <rect x="100" y="136" width="160" height="26" rx="4" fill="var(--color-primary-light)" />

          {/* libro abierto encima */}
          <g transform="translate(180 118)">
            <path
              d="M0 -6 C-34 -24 -74 -20 -100 -6 V44 C-74 30 -34 26 0 44 C34 26 74 30 100 44 V-6 C74 -20 34 -24 0 -6Z"
              fill="var(--color-card)"
              stroke="var(--color-ink)"
              strokeWidth="2.5"
            />
            <path d="M0 -6 V44" stroke="var(--color-accent)" strokeWidth="2.5" fill="none" />
            <path d="M-72 6 h48 M-72 18 h48 M-72 30 h40" stroke="var(--color-ink)" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <path d="M24 6 h48 M24 18 h48 M24 30 h40" stroke="var(--color-ink)" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          </g>

          {/* marcapáginas */}
          <path d="M256 96 v54 l-10 -10 -10 10 v-54 Z" fill="var(--color-stamp)" />
        </svg>
      </div>
    </section>
  );
}
