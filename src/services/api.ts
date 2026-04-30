import axios from 'axios';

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

const API_BASE_URL = '/api';

export const api = {
  getBooks: async (): Promise<IBook[]> => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  },
  addBook: async (book: IBookFormData): Promise<IBook> => {
    const response = await axios.post(API_BASE_URL, book);
    return response.data;
  },
  deleteBook: async (id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/${id}`);
  },
  updateBookStatus: async (id: string, status: 'Lido' | 'Não lido'): Promise<IBook> => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, { status });
    return response.data;
  },
};

export type { IBook, IBookFormData };
