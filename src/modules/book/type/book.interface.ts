import { Document } from "mongoose";

export interface IBook extends Document {
  title: string;
  author: string;
  isbn: string;
  publicationDate: Date;
  genre: string;
  copies: number; 
  createdAt: Date;
}