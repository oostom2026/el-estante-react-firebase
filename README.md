# 📚 El Estante — Biblioteca digital (React + Firebase)

Aplicación React que consume Firebase Firestore como backend, renderiza los
datos de forma condicional (carga / éxito / error) y permite agregar libros
mediante un formulario con validaciones dinámicas en tiempo real.

## Estructura del proyecto

```
el-estante/
├─ src/
│  ├─ components/
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx             # Landing page (portada)
│  │  ├─ About.jsx            # Propósito del proyecto
│  │  ├─ BookCatalog.jsx      # Renderizado condicional (loading/success/error)
│  │  ├─ BookCard.jsx         # Ficha individual de un libro
│  │  ├─ AddBookForm.jsx      # Formulario controlado con validación dinámica
│  │  └─ Footer.jsx
│  ├─ hooks/
│  │  └─ useBooks.js          # Toda la lógica de Firestore (lectura/escritura)
│  ├─ utils/
│  │  └─ validators.js        # Reglas de validación por campo
│  ├─ firebase.js             # Inicialización de Firebase
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ .env.example
├─ index.html
└─ package.json
```

## 1. Requisitos previos

- Node.js 18 o superior instalado.
- Una cuenta de Google para crear el proyecto de Firebase.

## 2. Crear el proyecto en Firebase

1. Entra a [console.firebase.google.com](https://console.firebase.google.com) y crea un proyecto nuevo.
2. En el menú lateral, entra a **Compilación → Firestore Database** y pulsa
   **Crear base de datos** (modo de producción o de prueba, cualquiera sirve para el curso).
3. Ve a **Configuración del proyecto** (ícono de engrane) → pestaña **General**.
4. En "Tus apps", pulsa el ícono `</>` para registrar una app web y copia el
   objeto `firebaseConfig` que te muestra.
5. En Firestore, en la pestaña **Reglas**, usa algo simple para el curso
   (ábrelo para lectura/escritura pública mientras desarrollas; **no lo dejes
   así en producción real**):

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /libros/{docId} {
         allow read, write: if true;
       }
     }
   }
   ```

## 3. Configurar el proyecto localmente

```bash
cd el-estante
npm install
cp .env.example .env
```

Abre `.env` y pega los valores que copiaste del `firebaseConfig` de Firebase:

```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

## 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre la URL que muestra la terminal (normalmente `http://localhost:5173`).

La colección de Firestore que usa la app se llama **`libros`** y se crea
sola en cuanto agregas el primer libro desde el formulario.

## 5. Compilar para producción

```bash
npm run build
npm run preview   # opcional, para probar el build localmente
```

## 6. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "El Estante: catálogo de libros con React y Firebase"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/el-estante.git
git push -u origin main
```

> El archivo `.env` está en `.gitignore` a propósito: nunca subas tus claves
> reales a un repositorio público. Deja `.env.example` como referencia para
> quien clone el proyecto.

## Cómo cumple cada requisito de la actividad

| Requisito | Dónde está |
|---|---|
| Landing page con propósito e imágenes | `Hero.jsx` + `About.jsx` |
| Consumo de datos desde el backend (Firebase) | `hooks/useBooks.js` (Firestore `onSnapshot`) |
| Renderizado condicional (carga/éxito/error) | `components/BookCatalog.jsx` |
| Formulario para agregar registros | `components/AddBookForm.jsx` |
| Validaciones dinámicas en tiempo real | `utils/validators.js` + estado `errors` recalculado en cada cambio |
| Componentes con responsabilidades definidas | carpeta `src/components` y `src/hooks` |
