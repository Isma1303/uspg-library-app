import { ParentService } from "../../system/service";
import type { IBookCategory, IBookCategoryNew, IBookCategoryUpdate } from "../interfaces/book_category.interface";

export class CategoriesService extends ParentService {
  constructor() {
    super("/book/categories");
  }

  async getAllCategories(): Promise<IBookCategory[]> {
    return this.getAll<IBookCategory>();
  }

  async getCategoryById(id: number): Promise<IBookCategory> {
    return this.getById<IBookCategory>(id);
  }

  async createCategory(data: IBookCategoryNew): Promise<IBookCategory> {
    return this.post<IBookCategory>(data);
  }

  async updateCategory(id: number, data: IBookCategoryUpdate): Promise<IBookCategory> {
    return this.put<IBookCategory>(id, data);
  }

  async deleteCategory(id: number): Promise<void> {
    return this.delete<void>(id);
  }
}
