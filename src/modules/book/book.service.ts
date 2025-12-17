import { AppError } from "../../utils/AppError";
import { BookModel } from "./book.model";

export const BookService = {

  createBook: async (data: any) => {
    const exists = await BookModel.findOne({ isbn: data.isbn });
    if (exists) throw new AppError("Book with this ISBN already exists", 400);

    const book = await BookModel.create(data);
    return book;
  },


  getBooks: async (query: any) => {
    const filter: any = {};

    if (query.title) {
      filter.title = { $regex: query.title, $options: "i" };
    }

    if (query.author) {
      filter.author = { $regex: query.author, $options: "i" };
    }

    if (query.genre) {
      filter.genre = query.genre;
    }

    const books = await BookModel.find(filter).sort({ createdAt: -1 });

    return books;
  },


  getBookById: async (id: string) => {
    const book = await BookModel.findById(id);
    if (!book) throw new AppError("Book not found", 404);
    return book;
  },


  updateBook: async (id: string, data: any) => {
    const book = await BookModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    if (!book) throw new AppError("Book not found", 404);
    return book;
  },


  deleteBook: async (id: string) => {
    const book = await BookModel.findByIdAndDelete(id);
    if (!book) throw new AppError("Book not found", 404);
    return book;
  },
};
