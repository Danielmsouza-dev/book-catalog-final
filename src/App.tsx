import { useState, useEffect } from 'react';
import { api } from './services/api';
import type { IBook } from './interfaces';
import BookList from './components/BookList';
import BookForm from './components/BookForm';

function App() {
  const [books, setBooks] = useState<IBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBooks = async () => {
    try {
      const data = await api.getBooks();
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError('Erro ao carregar livros.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAddBook = async (newBook: { title: string; author: string; year: number }) => {
    try {
      const added = await api.addBook(newBook);
      setBooks(prev => [...prev, added]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBook = async (id: string) => {
    try {
      await api.deleteBook(id);
      setBooks(prev => prev.filter(book => book.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id: string, newStatus: 'Lido' | 'Não lido') => {
    try {
      const updated = await api.updateBookStatus(id, newStatus);
      setBooks(prev => prev.map(book => book.id === id ? updated : book));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Carregando...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Catálogo de Livros</h1>
      <BookForm onAdd={handleAddBook} />
      <BookList
        books={books}
        onDelete={handleDeleteBook}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}

export default App;
