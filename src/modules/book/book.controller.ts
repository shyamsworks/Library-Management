import { Request, Response } from "express";
import { catchAsync } from "../../utils/CatchAsync";
import { BookService } from "./book.service";

export const BookController = {

  createBook: catchAsync(async (req: Request, res: Response) => {
    const book = await BookService.createBook(req.body);
    res.status(201).json({ message: "Book created", data: book });
  }),

  getBooks: catchAsync(async (req: Request, res: Response) => {
    const books = await BookService.getBooks(req.query);
    res.status(200).json({ data: books });
  }),

  getBookById: catchAsync(async (req: Request, res: Response) => {
    const book = await BookService.getBookById(req.params.id);
    res.status(200).json({ data: book });
  }),

  updateBook: catchAsync(async (req: Request, res: Response) => {
    const book = await BookService.updateBook(req.params.id, req.body);
    res.status(200).json({ message: "Book updated", data: book });
  }),

  deleteBook: catchAsync(async (req: Request, res: Response) => {
    await BookService.deleteBook(req.params.id);
    res.status(200).json({ message: "Book deleted" });
  }),
};
