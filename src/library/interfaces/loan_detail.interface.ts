export interface ILoanDetail {
    loan_detail_id: number;
    loan_id: number;
    book_copy_id: number;
    return_dt: Date;
    detail_status_cd: string; 
}

export interface ILoanDetailNew extends Omit<ILoanDetail, 'loan_detail_id'> {}
export interface ILoanDetailUpdate extends Partial<ILoanDetail> {}