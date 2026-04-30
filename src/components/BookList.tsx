// Mesma interface (poderia ser importada, mas vamos repetir para não depender de exports)
interface IBook {
  _id: string;
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

import BookItem from './BookItem';

interface BookListProps {
  books: IBook[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, newStatus: 'Lido' | 'Não lido') => void;
}

const BookList = ({ books, onDelete, onStatusChange }: BookListProps) => {
  if (books.length === 0) return <p>Nenhum livro cadastrado.</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {books.map((book) => <BookItem key={book._id} book={book} onDelete={onDelete} onStatusChange={onStatusChange} />)}
    </ul>
  );
};

export default BookList;
