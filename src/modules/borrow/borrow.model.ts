import mongoose, { Schema } from "mongoose";
import { IBorrow } from "./type/borrow.interface";

const borrowSchema = new Schema<IBorrow>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    book: {
      type: Schema.Types.ObjectId,
      ref: "books",
      required: true,
    },

    borrowedAt: {
      type: Date,
      default: Date.now,
    },

    returnedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const BorrowModel = mongoose.model<IBorrow>("Borrow", borrowSchema);
