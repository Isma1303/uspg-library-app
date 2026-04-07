import { ParentService } from "../../system/service";
import type { IAuthor, IAuthorNew, IAuthorUpdate } from "../interfaces/author.interface";

export class AuthorsService extends ParentService {
  constructor() {
    super("/book/authors");
  }

  async getAllAuthors(): Promise<IAuthor[]> {
    return this.getAll<IAuthor>();
  }

  async getAuthorById(id: number): Promise<IAuthor> {
    return this.getById<IAuthor>(id);
  }

  async createAuthor(data: IAuthorNew): Promise<IAuthor> {
    return this.post<IAuthor>(data);
  }

  async updateAuthor(id: number, data: IAuthorUpdate): Promise<IAuthor> {
    return this.put<IAuthor>(id, data);
  }

  async deleteAuthor(id: number): Promise<void> {
    return this.delete<void>(id);
  }
}
