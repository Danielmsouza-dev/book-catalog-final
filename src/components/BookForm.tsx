import { useState } from 'react';

interface IBookFormData {
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

interface BookFormProps {
  onAddBook: (book: IBookFormData) => void;
}

const BookForm = ({ onAddBook }: BookFormProps) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    onAddBook({ title: title.trim(), author: author.trim(), status });
    setTitle('');
    setAuthor('');
    setStatus('Não lido');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3>Adicionar novo livro</h3>
      <input type="text" placeholder="Título" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ padding: '8px' }} />
      <input type="text" placeholder="Autor" value={author} onChange={(e) => setAuthor(e.target.value)} required style={{ padding: '8px' }} />
      <select value={status} onChange={(e) => setStatus(e.target.value as 'Lido' | 'Não lido')} style={{ padding: '8px' }}>
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit" style={{ padding: '8px', backgroundColor: '#0d6efd', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Adicionar</button>
    </form>
  );
};

export default BookForm;
