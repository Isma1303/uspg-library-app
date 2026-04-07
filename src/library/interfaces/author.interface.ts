export interface IAuthor {
    author_id: number;
    author_nm: string;
}

export interface IAuthorNew extends Omit<IAuthor, 'author_id'> {}
export interface IAuthorUpdate extends Partial<IAuthor> {}