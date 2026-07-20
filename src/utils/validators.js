export const GENEROS = [
  "Ficción",
  "No ficción",
  "Fantasía",
  "Ciencia ficción",
  "Misterio",
  "Romance",
  "Historia",
  "Biografía",
  "Poesía",
  "Infantil",
];

const CURRENT_YEAR = new Date().getFullYear();

export const CAMPOS_INICIALES = {
  titulo: "",
  autor: "",
  genero: "",
  anio: "",
  portadaUrl: "",
  calificacion: "",
  sinopsis: "",
};

/**
 * Valida un solo campo y devuelve un mensaje de error (string) o "" si es válido.
 * Se ejecuta en cada cambio para dar retroalimentación en tiempo real.
 */
export function validateField(name, value) {
  switch (name) {
    case "titulo": {
      const v = value.trim();
      if (!v) return "El título es obligatorio.";
      if (v.length < 2) return "Usa al menos 2 caracteres.";
      if (v.length > 120) return "Máximo 120 caracteres.";
      return "";
    }
    case "autor": {
      const v = value.trim();
      if (!v) return "El autor es obligatorio.";
      if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ.'\- ]+$/.test(v)) {
        return "Solo letras, espacios, puntos y guiones.";
      }
      if (v.length < 3) return "Usa al menos 3 caracteres.";
      return "";
    }
    case "genero": {
      if (!value) return "Selecciona un género.";
      return "";
    }
    case "anio": {
      if (value === "") return "El año de publicación es obligatorio.";
      const n = Number(value);
      if (!Number.isInteger(n)) return "Debe ser un número entero.";
      if (n < 1450 || n > CURRENT_YEAR) {
        return `Debe estar entre 1450 y ${CURRENT_YEAR}.`;
      }
      return "";
    }
    case "portadaUrl": {
      if (!value) return ""; // campo opcional
      try {
        const url = new URL(value);
        if (!/^https?:$/.test(url.protocol)) {
          return "La URL debe iniciar con http:// o https://.";
        }
      } catch {
        return "Ingresa una URL válida, por ejemplo https://...";
      }
      return "";
    }
    case "calificacion": {
      if (value === "") return "Califica el libro del 1 al 5.";
      const n = Number(value);
      if (!Number.isInteger(n) || n < 1 || n > 5) {
        return "Elige un número entero entre 1 y 5.";
      }
      return "";
    }
    case "sinopsis": {
      const v = value.trim();
      if (!v) return "La sinopsis es obligatoria.";
      if (v.length < 20) return "Escribe al menos 20 caracteres.";
      if (v.length > 500) return "Máximo 500 caracteres.";
      return "";
    }
    default:
      return "";
  }
}

/** Valida todos los campos de una vez, útil al intentar enviar el formulario. */
export function validateAll(values) {
  const errors = {};
  Object.keys(values).forEach((key) => {
    const message = validateField(key, values[key]);
    if (message) errors[key] = message;
  });
  return errors;
}
