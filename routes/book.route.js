import express from 'express';
import {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
} from '../controllers/book.controller.js';

const bookRouter = express.Router();

bookRouter.get('/', getAllBooks);
bookRouter.get('/:id', getBookById);

bookRouter.post('/', createBook);

bookRouter.put('/:id', updateBook);

export default bookRouter;
