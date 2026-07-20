const CARACTERISTICAS = [
  {
    titulo: "Lectura en vivo",
    texto:
      "El catálogo se conecta a Firebase Firestore y se actualiza al instante: no hay que recargar la página para ver un libro nuevo.",
  },
  {
    titulo: "Fichas de catálogo",
    texto:
      "Cada libro se muestra como una ficha con género, año, calificación y sinopsis, al estilo de una tarjeta de biblioteca.",
  },
  {
    titulo: "Formulario validado",
    texto:
      "Agregar un libro exige datos completos y coherentes: los errores se muestran mientras escribes, antes de intentar guardar.",
  },
];

export default function About() {
  return (
    <section id="proposito" className="about">
      <div className="about__intro">
        <h2>Cómo funciona el estante</h2>
        <p>
          Este proyecto demuestra el consumo de un backend en la nube desde
          React: los datos viven en Firestore, la interfaz reacciona a tres
          estados posibles de la petición y el formulario de ingreso valida
          cada campo en tiempo real antes de permitir el envío.
        </p>
      </div>
      <div className="about__grid">
        {CARACTERISTICAS.map((c) => (
          <article className="feature-card" key={c.titulo}>
            <h3>{c.titulo}</h3>
            <p>{c.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
