import { useCallback, useEffect, useState } from "react";
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

const COLLECTION_NAME = "libros";

/**
 * Encapsula toda la comunicación con Firestore para la colección "libros".
 * Expone el estado de la petición (loading / success / error) para que
 * los componentes de presentación solo se preocupen de renderizar.
 */
export function useBooks() {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("loading"); // 'loading' | 'success' | 'error'
  const [error, setError] = useState(null);

  useEffect(() => {
    setStatus("loading");
    const librosQuery = query(
      collection(db, COLLECTION_NAME),
      orderBy("creadoEn", "desc")
    );

    const unsubscribe = onSnapshot(
      librosQuery,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setBooks(data);
        setStatus("success");
      },
      (err) => {
        console.error("Error al leer la colección 'libros':", err);
        setError(
          err?.message ||
            "No se pudo conectar con la biblioteca. Verifica tu configuración de Firebase."
        );
        setStatus("error");
      }
    );

    return () => unsubscribe();
  }, []);

  const addBook = useCallback(async (nuevoLibro) => {
    await addDoc(collection(db, COLLECTION_NAME), {
      ...nuevoLibro,
      creadoEn: serverTimestamp(),
    });
  }, []);

  return { books, status, error, addBook };
}
