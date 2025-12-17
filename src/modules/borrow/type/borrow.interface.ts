import { Document, Types } from "mongoose";

export interface IBorrow extends Document {
  user: Types.ObjectId;
  book: Types.ObjectId;
  borrowedAt: Date;
  returnedAt?: Date;
}