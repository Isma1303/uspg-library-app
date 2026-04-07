export interface IBook { 
    book_id : number,
    book_nm: string
    book_cd: string,
    book_img: string
    publication_year: number,
    publisher_nm: string,
    book_category_id: number
    isbn: string
    description_tx: string
}

export interface IBookNew extends Omit<IBook, 'book_id'> {}
export interface IBookUpdate extends Partial<IBook> {}