import BookItem from './BookItem';
import type { IBook } from '../interfaces';

interface BookListProps {
  books: IBook[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, newStatus: 'Lido' | 'Não lido') => void;
}

const BookList = ({ books, onDelete, onStatusChange }: BookListProps) => {
  if (!Array.isArray(books) || books.length === 0) {
    return <p>Nenhum livro cadastrado.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </ul>
  );
};

export default BookList;
