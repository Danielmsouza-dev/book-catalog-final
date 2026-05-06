import type { IBook } from '../interfaces';

interface BookItemProps {
  book: IBook;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, newStatus: 'Lido' | 'Não lido') => void;
}

const BookItem = ({ book, onDelete, onStatusChange }: BookItemProps) => {
  const handleStatusToggle = () => {
    const newStatus = book.status === 'Lido' ? 'Não lido' : 'Lido';
    onStatusChange(book.id, newStatus);
  };

  return (
    <div style={styles.item}>
      <div style={styles.info}>
        <strong>{book.title}</strong> – {book.author} ({book.status})
      </div>
      <div>
        <button onClick={handleStatusToggle} style={styles.statusButton}>
          Alternar status
        </button>
        <button onClick={() => onDelete(book.id)} style={styles.deleteButton}>
          Remover
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #ccc',
    padding: '8px 0'
  },
  info: { flex: 1 },
  statusButton: {
    marginRight: '8px',
    padding: '4px 8px',
    backgroundColor: '#ffc107',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  deleteButton: {
    padding: '4px 8px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default BookItem;
