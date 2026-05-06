export interface IBook {
  id: string;
  title: string;
  author: string;
  year?: number;
  status: 'Lido' | 'Não lido';
}

export interface IBookFormData {
  title: string;
  author: string;
  year: number;
}
