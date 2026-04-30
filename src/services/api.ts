import axios from 'axios';

const API_BASE_URL = 'https://crudcrud.com/api/637b1bac6e0545968b3c3bbd2fb70092';

export const api = {
  getBooks: async () => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  },
  addBook: async (book) => {
    const response = await axios.post(API_BASE_URL, book);
    return response.data;
  },
  deleteBook: async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
  },
  updateBookStatus: async (id, status) => {
    const book = await axios.get(`${API_BASE_URL}/${id}`);
    const updatedBook = { ...book.data, status };
    const response = await axios.put(`${API_BASE_URL}/${id}`, updatedBook);
    return response.data;
  },
};
