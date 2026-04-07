import { ParentService } from "../../system/service";
import type { IBookCopy, IBookCopyNew, IBookCopyUpdate } from "../interfaces/book_copy.interface";

export class BookCopiesService extends ParentService {
  constructor() {
    super("/book/copies");
  }

  async getAllCopies(): Promise<IBookCopy[]> {
    return this.getAll<IBookCopy>();
  }

  async getCopyById(id: number): Promise<IBookCopy> {
    return this.getById<IBookCopy>(id);
  }

  async createCopy(data: IBookCopyNew): Promise<IBookCopy> {
    return this.post<IBookCopy>(data);
  }

  async updateCopy(id: number, data: IBookCopyUpdate): Promise<IBookCopy> {
    return this.put<IBookCopy>(id, data);
  }

  async deleteCopy(id: number): Promise<void> {
    return this.delete<void>(id);
  }
}
