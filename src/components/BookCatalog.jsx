import BookCard from "./BookCard";

export default function BookCatalog({ books, status, error }) {
  return (
    <section id="catalogo" className="catalog">
      <div className="catalog__heading">
        <h2>Catálogo</h2>
        <p>Todo lo que la comunidad ha ido dejando en el estante.</p>
      </div>

      {status === "loading" && (
        <div className="state-panel state-panel--loading" role="status">
          <span className="spinner" aria-hidden="true" />
          <p>Buscando libros en el estante…</p>
        </div>
      )}

      {status === "error" && (
        <div className="state-panel state-panel--error" role="alert">
          <p className="state-panel__title">No se pudo cargar el catálogo</p>
          <p>{error}</p>
          <p className="state-panel__hint">
            Revisa tu conexión y la configuración de Firebase en el archivo
            <code> .env</code>, luego vuelve a intentarlo.
          </p>
        </div>
      )}

      {status === "success" && books.length === 0 && (
        <div className="state-panel state-panel--empty">
          <p className="state-panel__title">El estante está vacío</p>
          <p>Sé la primera persona en agregar un libro más abajo.</p>
        </div>
      )}

      {status === "success" && books.length > 0 && (
        <div className="catalog__grid">
          {books.map((libro) => (
            <BookCard key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </section>
  );
}
