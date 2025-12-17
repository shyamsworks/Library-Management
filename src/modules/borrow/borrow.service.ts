import { BorrowModel } from "./borrow.model";
import { AppError } from "../../utils/AppError";
import { BookModel } from "../book/book.model";

export const BorrowService = {

  borrowBook: async (userId: string, bookId: string) => {
    const book = await BookModel.findById(bookId);
    if (!book) throw new AppError("Book not found", 404);

    if (book.copies <= 0)
      throw new AppError("No copies available to borrow", 400);


    const alreadyBorrowed = await BorrowModel.findOne({
      user: userId,
      book: bookId,
      returnedAt: null,
    });

    if (alreadyBorrowed) {
      throw new AppError(
        "You have already borrowed this book. Please return it first.",
        400
      );
    }

    const borrow = await BorrowModel.create({
      user: userId,
      book: bookId,
    });

    book.copies -= 1;
    await book.save();

    return borrow;
  },

  returnBook: async (borrowId: string) => {
    const borrow = await BorrowModel.findById(borrowId);
    if (!borrow) throw new AppError("Borrow record not found", 404);

    if (borrow.returnedAt) throw new AppError("Book already returned", 400);

    borrow.returnedAt = new Date();
    await borrow.save();

    const book = await BookModel.findById(borrow.book);
    if (book) {
      book.copies += 1;
      await book.save();
    }

    return borrow;
  },

  userHistory: async (userId: string) => {
    return BorrowModel.find({ user: userId })
      .populate("book", "title author genre") 
      .sort({ borrowedAt: -1 });
  },

  bookHistory: async (bookId: string) => {
    return BorrowModel.find({ book: bookId })
      .populate("user", "name email") 
      .sort({ borrowedAt: -1 });
  },
};
