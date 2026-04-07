export interface ILoan {
    loan_id: number;
    user_id: number;
    loan_dt: Date;
    due_dt: Date;
    return_dt: Date;
    status_cd: string
    observations_tx: number;
}

export interface ILoanNew extends Omit<ILoan, 'loan_id'> {}
export interface ILoanUpdate extends Partial<ILoan> {}