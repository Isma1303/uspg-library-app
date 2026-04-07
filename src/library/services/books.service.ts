import { ParentService } from "../../system/service";
import type { IBook, IBookNew, IBookUpdate } from "../interfaces/books.interface";

export class BooksService extends ParentService {
  constructor() {
    super("/book/books");
  }

  async getAllBooks(): Promise<IBook[]> {
    return this.getAll<IBook>();
  }

  async getBookById(id: number): Promise<IBook> {
    return this.getById<IBook>(id);
  }

  async createBook(data: IBookNew): Promise<IBook> {
    return this.post<IBook>(data);
  }

  async updateBook(id: number, data: IBookUpdate): Promise<IBook> {
    return this.put<IBook>(id, data);
  }

  async deleteBook(id: number): Promise<void> {
    return this.delete<void>(id);
  }
}
