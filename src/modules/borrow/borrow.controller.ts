import { Request, Response } from "express";
import { catchAsync } from "../../utils/CatchAsync";
import { BorrowService } from "./borrow.service";
import { AuthRequest } from "../../middlewares/authMiddleware/verifyToken";

export const BorrowController = {

  borrowBook: catchAsync(async (req: AuthRequest, res: Response) => {
    const borrow = await BorrowService.borrowBook(req.user!.id, req.body.bookId);
    res.status(201).json({ message: "Book borrowed", data: borrow });
  }),

  returnBook: catchAsync(async (req: Request, res: Response) => {
    const result = await BorrowService.returnBook(req.params.id);
    res.json({ message: "Book returned", data: result });
  }),

  userHistory: catchAsync(async (req: Request, res: Response) => {
    const data = await BorrowService.userHistory(req.params.userId);
    res.json({ data });
  }),

  bookHistory: catchAsync(async (req: Request, res: Response) => {
    const data = await BorrowService.bookHistory(req.params.bookId);
    res.json({ data });
  }),

};
