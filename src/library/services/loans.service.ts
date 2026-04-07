import { ParentService } from "../../system/service";
import type { ILoan, ILoanNew, ILoanUpdate } from "../interfaces/loan.interface";

export class LoansService extends ParentService {
  constructor() {
    super("/book/loans");
  }

  async getAllLoans(): Promise<ILoan[]> {
    return this.getAll<ILoan>();
  }

  async getLoanById(id: number): Promise<ILoan> {
    return this.getById<ILoan>(id);
  }

  async createLoan(data: ILoanNew): Promise<ILoan> {
    return this.post<ILoan>(data);
  }

  async updateLoan(id: number, data: ILoanUpdate): Promise<ILoan> {
    return this.put<ILoan>(id, data);
  }

  async deleteLoan(id: number): Promise<void> {
    return this.delete<void>(id);
  }
}
