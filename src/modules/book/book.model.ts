import mongoose, { Schema } from "mongoose";
import { IBook } from "./type/book.interface";

const bookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    isbn: { type: String, required: true, unique: true },
    publicationDate: { type: Date },
    genre: { type: String },
    copies: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export const BookModel = mongoose.model<IBook>("books", bookSchema);
