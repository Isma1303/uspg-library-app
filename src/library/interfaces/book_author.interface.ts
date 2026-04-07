export interface IBookAuthor {
    book_id: number;
    author_id: number;
}

export interface IBookAuthorNew extends Omit<IBookAuthor, 'book_id' | 'author_id'> {}
export interface IBookAuthorUpdate extends Partial<IBookAuthor> {}
