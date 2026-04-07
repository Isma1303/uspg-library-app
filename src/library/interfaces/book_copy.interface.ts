export interface IBookCopy {
    book_copy_id: number;
    book_id: number;
    inventory_cd: string;
    status_cd: string
    condition_cd: string
    acquisition_dt: Date
    is_active: boolean
}

export interface IBookCopyNew extends Omit<IBookCopy, 'book_copy_id'> {}
export interface IBookCopyUpdate extends Partial<IBookCopy> {}