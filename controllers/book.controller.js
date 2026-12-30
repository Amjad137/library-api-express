import mongoose from 'mongoose';
import Book from '../models/book.model.js';

//category, searchKey, inStock, sortBy(createdAt), sortOrder(asc, desc), page, limit
export const getAllBooks = async (req, res) => {
  try {
    const {
      category,
      searchKey,
      inStock,
      sortBy = 'createdAt',
      sort = 'desc',
      page = 1,
      limit = 10,
    } = req.query;
    console.log('🚀 ~ getAllBooks ~ searchKey:', searchKey);

    const filter = {};
    if (category) {
      filter.category = category.toLowerCase();
    }

    if (searchKey) {
      filter.$or = [
        { title: { $regex: searchKey, $options: 'i' } },
        { author: { $regex: searchKey, $options: 'i' } },
        { category: { $regex: searchKey, $options: 'i' } },
      ];
    }

    if (inStock === 'true') {
      filter.quantity = { $gt: 0 };
    } else if (inStock === 'false') {
      filter.quantity = 0;
    }

    const allowedSortFields = ['title', 'author', 'quantity', 'createdAt'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = sort === 'asc' ? 1 : -1;

    const pageNumber = Math.max(1, Number(page) || 1);
    const limitNumber = Math.min(50, Math.max(1, Number(limit) || 10));
    const skip = (pageNumber - 1) * limitNumber;

    // const books = await Book.find(filter)
    //   .sort({
    //     [sortField]: sortOrder,
    //   })
    //   .skip(skip)
    //   .limit(limitNumber);
    // const totalBooks = await Book.countDocuments(filter);

    console.log('🚀 ~ getAllBooks ~ filter:', filter);
    const [books, totalBooks] = await Promise.all([
      Book.find(filter)
        .sort({
          [sortField]: sortOrder,
        })
        .skip(skip)
        .limit(limitNumber),
      Book.countDocuments(filter),
    ]);

    res.status(200).json({
      totalBooks,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalBooks / limitNumber),
      books,
    });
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

// Update Book By ID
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
      { _id: id },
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

export const patchBook = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid Book Id' });
    }

    const fetchedBook = await Book.findById(id);

    if (!fetchedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const { title, author, quantity, category } = req.body;

    if (title !== undefined) fetchedBook.title = title;
    if (author !== undefined) fetchedBook.author = author;
    if (quantity !== undefined) fetchedBook.quantity = quantity;
    if (category !== undefined) fetchedBook.category = category;

    const updatedBook = await fetchedBook.save();

    res.json({
      message: 'Book partially updated successfully',
      book: updatedBook,
    });
  } catch (error) {
    console.log('🚀 ~ updateBook ~ error:', error);
    res.status(500).json({
      message: 'Failed to update book',
    });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid Book Id' });
    }

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({
      message: 'Book deleted successfully',
    });
  } catch (error) {
    console.log('🚀 ~ deleteBook ~ error:', error);
    res.status(500).json({
      message: 'Failed to delete book',
    });
  }
};
