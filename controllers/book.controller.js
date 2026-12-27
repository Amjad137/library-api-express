import mongoose from 'mongoose';
import Book from '../models/book.model.js';

export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.json(books);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to fetch books',
    });
  }
};

export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid Book Id' });
    }

    const fetchedBook = await Book.findById(id);

    if (!fetchedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(fetchedBook);
  } catch (error) {
    console.log('🚀 ~ getBookById ~ error:', error);
    res.status(500).json({
      message: 'Failed to fetch book',
    });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author, quantity, category } = req.body;
    if (!title) {
      return res.status(400).json({
        message: 'Title is required',
      });
    }

    if (!author) {
      return res.status(400).json({
        message: 'Author is required',
      });
    }

    if (!quantity) {
      return res.status(400).json({
        message: 'Quantity is required',
      });
    }
    if (!category) {
      return res.status(400).json({
        message: 'Category is required',
      });
    }

    if (Number(quantity) < 0) {
      return res.status(400).json({
        message: 'Quantity should be greater than or equal to zero',
      });
    }

    const newBook = await Book.create({
      title,
      author,
      quantity,
      category,
    });

    res.status(201).json({
      message: 'Book Created Successfully',
      book: newBook,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to create book',
    });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid Book Id' });
    }

    const { title, author, quantity, category } = req.body;

    if (Number(quantity) < 0) {
      return res.status(400).json({
        message: 'Quantity should be greater than or equal to zero',
      });
    }
    const fetchedBook = await Book.findById(id);

    if (!fetchedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const newBook = await Book.updateOne(
      { id },
      {
        title,
        author,
        quantity,
        category,
      },
    );

    res.status(201).json({
      message: 'Book Updated Successfully',
      book: newBook,
    });
  } catch (error) {
    console.log('🚀 ~ updateBook ~ error:', error);
    res.status(500).json({
      message: 'Failed to update book',
    });
  }
};
