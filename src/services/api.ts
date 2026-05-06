import axios from 'axios';
import type { IBook, IBookFormData } from '../interfaces';

const API_BASE_URL = '/api';

export const api = {
  getBooks: async (): Promise<IBook[]> => {
    const response = await axios.get(`${API_BASE_URL}/books`);
    return Array.isArray(response.data) ? response.data : [];
  },
  addBook: async (book: IBookFormData): Promise<IBook> => {
    const response = await axios.post(`${API_BASE_URL}/books`, {
      ...book,
      status: 'Não lido'
    });
    return response.data;
  },
  deleteBook: async (id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/books/${id}`);
  },
  updateBookStatus: async (id: string, status: 'Lido' | 'Não lido'): Promise<IBook> => {
    const response = await axios.put(`${API_BASE_URL}/books/${id}`, { status });
    return response.data;
  },
};
