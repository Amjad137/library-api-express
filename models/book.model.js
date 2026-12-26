import mongoose from 'mongoose';
import { COLLECTIONS } from '../constants/db.constant.js';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Book = mongoose.model(COLLECTIONS.Book, bookSchema);

export default Book;
