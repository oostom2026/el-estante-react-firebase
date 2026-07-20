import { useMemo, useState } from "react";
import { CAMPOS_INICIALES, GENEROS, validateAll, validateField } from "../utils/validators";

const CAMPOS = [
  { name: "titulo", label: "Título", type: "text", placeholder: "Cien años de soledad" },
  { name: "autor", label: "Autor o autora", type: "text", placeholder: "Gabriel García Márquez" },
  { name: "anio", label: "Año de publicación", type: "number", placeholder: "1967" },
  { name: "portadaUrl", label: "URL de portada (opcional)", type: "url", placeholder: "https://..." },
];

export default function AddBookForm({ onAddBook }) {
  const [values, setValues] = useState(CAMPOS_INICIALES);
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });

  // Se recalcula en cada render a partir de los valores actuales: validación en vivo.
  const errors = useMemo(() => validateAll(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitState.status === "success" || submitState.status === "error") {
      setSubmitState({ status: "idle", message: "" });
    }
  }

  function handleBlur(name) {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function showError(name) {
    return touched[name] && errors[name] ? errors[name] : "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(values).map((k) => [k, true]));
    setTouched(allTouched);

    const finalErrors = validateAll(values);
    if (Object.keys(finalErrors).length > 0) {
      setSubmitState({ status: "error", message: "Revisa los campos marcados en rojo." });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });
    try {
      await onAddBook({
        titulo: values.titulo.trim(),
        autor: values.autor.trim(),
        genero: values.genero,
        anio: Number(values.anio),
        portadaUrl: values.portadaUrl.trim(),
        calificacion: Number(values.calificacion),
        sinopsis: values.sinopsis.trim(),
      });
      setValues(CAMPOS_INICIALES);
      setTouched({});
      setSubmitState({ status: "success", message: "¡Libro agregado al estante!" });
    } catch (err) {
      console.error("Error al guardar el libro:", err);
      setSubmitState({
        status: "error",
        message: err?.message || "No se pudo guardar el libro. Intenta de nuevo.",
      });
    }
  }

  return (
    <section id="agregar" className="add-book">
      <div className="add-book__heading">
        <h2>Agrega un libro</h2>
        <p>Completa la ficha; los campos se validan mientras escribes.</p>
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form__grid">
          {CAMPOS.map((campo) => (
            <div className="field" key={campo.name}>
              <label htmlFor={campo.name}>{campo.label}</label>
              <input
                id={campo.name}
                name={campo.name}
                type={campo.type}
                placeholder={campo.placeholder}
                value={values[campo.name]}
                onChange={(e) => handleChange(campo.name, e.target.value)}
                onBlur={() => handleBlur(campo.name)}
                aria-invalid={Boolean(showError(campo.name))}
                aria-describedby={`${campo.name}-error`}
                className={showError(campo.name) ? "field__input field__input--error" : "field__input"}
              />
              <p className="field__error" id={`${campo.name}-error`}>
                {showError(campo.name)}
              </p>
            </div>
          ))}

          <div className="field">
            <label htmlFor="genero">Género</label>
            <select
              id="genero"
              name="genero"
              value={values.genero}
              onChange={(e) => handleChange("genero", e.target.value)}
              onBlur={() => handleBlur("genero")}
              aria-invalid={Boolean(showError("genero"))}
              aria-describedby="genero-error"
              className={showError("genero") ? "field__input field__input--error" : "field__input"}
            >
              <option value="">Selecciona un género</option>
              {GENEROS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <p className="field__error" id="genero-error">
              {showError("genero")}
            </p>
          </div>

          <div className="field">
            <span className="field__label-static">Calificación</span>
            <div
              className="star-picker"
              role="radiogroup"
              aria-label="Calificación del 1 al 5"
              onBlur={() => handleBlur("calificacion")}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  role="radio"
                  aria-checked={Number(values.calificacion) === n}
                  className={
                    Number(values.calificacion) >= n ? "star star--filled" : "star"
                  }
                  onClick={() => {
                    handleChange("calificacion", String(n));
                    handleBlur("calificacion");
                  }}
                >
                  ★<span className="sr-only">{n} de 5</span>
                </button>
              ))}
            </div>
            <p className="field__error">{showError("calificacion")}</p>
          </div>
        </div>

        <div className="field">
          <label htmlFor="sinopsis">Sinopsis</label>
          <textarea
            id="sinopsis"
            name="sinopsis"
            rows={4}
            placeholder="De qué trata el libro, en un par de líneas…"
            value={values.sinopsis}
            onChange={(e) => handleChange("sinopsis", e.target.value)}
            onBlur={() => handleBlur("sinopsis")}
            aria-invalid={Boolean(showError("sinopsis"))}
            aria-describedby="sinopsis-error"
            className={showError("sinopsis") ? "field__input field__input--error" : "field__input"}
          />
          <div className="field__footer">
            <p className="field__error" id="sinopsis-error">
              {showError("sinopsis")}
            </p>
            <span className="field__counter">{values.sinopsis.trim().length}/500</span>
          </div>
        </div>

        <div className="form__actions">
          <button
            type="submit"
            className="btn btn--primary"
            disabled={submitState.status === "submitting" || (Object.keys(touched).length > 0 && !isValid)}
          >
            {submitState.status === "submitting" ? "Guardando…" : "Agregar al estante"}
          </button>

          {submitState.status === "success" && (
            <p className="form__feedback form__feedback--success" role="status">
              {submitState.message}
            </p>
          )}
          {submitState.status === "error" && (
            <p className="form__feedback form__feedback--error" role="alert">
              {submitState.message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
