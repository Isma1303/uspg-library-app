export interface IBookCategory { 
    book_category_id: number;
    book_category_nm: string;
}

export interface IBookCategoryNew extends Omit<IBookCategory, 'book_category_id'> {}
export interface IBookCategoryUpdate extends Partial<IBookCategory> {}