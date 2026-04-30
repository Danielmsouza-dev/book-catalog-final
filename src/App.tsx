import { useEffect, useState } from 'react';
import { api } from './services/api';
import BookList from './components/BookList';
import BookForm from './components/BookForm';

// Tipos definidos localmente
interface IBook {
  _id: string;
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

interface IBookFormData {
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

function App() {
  const [books, setBooks] = useState<IBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await api.getBooks();
        setBooks(data);
      } catch (err) {
        console.error(err);
        setError('Erro ao carregar livros. Verifique sua URL do crudcrud.');
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const handleAddBook = async (newBook: IBookFormData) => {
    try {
      const added = await api.addBook(newBook);
      setBooks(prev => [...prev, added]);
    } catch (err) {
      setError('Erro ao adicionar livro.');
    }
  };

  const handleDeleteBook = async (id: string) => {
    try {
      await api.deleteBook(id);
      setBooks(prev => prev.filter(book => book._id !== id));
    } catch (err) {
      setError('Erro ao remover livro.');
    }
  };

  const handleStatusChange = async (id: string, newStatus: 'Lido' | 'Não lido') => {
    try {
      const updated = await api.updateBookStatus(id, newStatus);
      setBooks(prev => prev.map(book => (book._id === id ? updated : book)));
    } catch (err) {
      setError('Erro ao atualizar status.');
    }
  };

  if (loading) return <div style={styles.container}>Carregando...</div>;

  return (
    <div style={styles.container}>
      <h1>📚 Catálogo de Livros</h1>
      {error && <div style={styles.error}>{error}</div>}
      <BookForm onAddBook={handleAddBook} />
      <BookList books={books} onDelete={handleDeleteBook} onStatusChange={handleStatusChange} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  error: {
    color: 'red',
    marginBottom: '10px',
  },
};

export default App;
