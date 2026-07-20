import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import BookCatalog from "./components/BookCatalog";
import AddBookForm from "./components/AddBookForm";
import Footer from "./components/Footer";
import { useBooks } from "./hooks/useBooks";

export default function App() {
  const { books, status, error, addBook } = useBooks();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <BookCatalog books={books} status={status} error={error} />
        <AddBookForm onAddBook={addBook} />
      </main>
      <Footer />
    </>
  );
}
