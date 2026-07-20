// Genera un "número de catálogo" corto a partir del género y el id del documento,
// como una signatura topográfica de biblioteca (p. ej. FAN-3F2A).
function callNumber(genero, id) {
  const prefix = (genero || "GEN").slice(0, 3).toUpperCase();
  const suffix = id.slice(0, 4).toUpperCase();
  return `${prefix}-${suffix}`;
}

export default function BookCard({ libro }) {
  const {
    id,
    titulo,
    autor,
    genero,
    anio,
    portadaUrl,
    calificacion,
    sinopsis,
  } = libro;

  return (
    <article className="book-card">
      <div className="book-card__punch" aria-hidden="true" />
      <div className="book-card__top">
        <span className="book-card__call">{callNumber(genero, id)}</span>
        <span className="book-card__stamp" title={`Calificación: ${calificacion} de 5`}>
          ★ {calificacion}
        </span>
      </div>

      <div className="book-card__body">
        {portadaUrl ? (
          <img
            className="book-card__cover"
            src={portadaUrl}
            alt={`Portada de ${titulo}`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="book-card__cover book-card__cover--placeholder" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path
                d="M12 6c-2-1.6-5-2-8-1.2v12.6c3-.8 6-.4 8 1.2 2-1.6 5-2 8-1.2V4.8C17 4 14 4.4 12 6z"
                fill="currentColor"
              />
            </svg>
          </div>
        )}

        <div className="book-card__info">
          <h3 className="book-card__title">{titulo}</h3>
          <p className="book-card__meta">
            {autor} · {anio}
          </p>
          <p className="book-card__genero">{genero}</p>
          <p className="book-card__sinopsis">{sinopsis}</p>
        </div>
      </div>
    </article>
  );
}
