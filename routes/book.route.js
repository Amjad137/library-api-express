import express from 'express';
import {
  createBook,
  deleteBook,
  getAllBooks,
  getBookById,
  patchBook,
  updateBook,
} from '../controllers/book.controller.js';

const bookRouter = express.Router();

bookRouter.get('/', getAllBooks);

bookRouter.get('/:id', getBookById);

bookRouter.post('/', createBook);

bookRouter.put('/:id', updateBook);

bookRouter.patch('/:id', patchBook);

bookRouter.delete('/:id', deleteBook);

export default bookRouter;
