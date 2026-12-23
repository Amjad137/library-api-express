import express from 'express';
import Books from './books/books-data.js';
import cors from 'cors';

const app = express();

//use -> middleware
app.use(
  cors({
    origin: 'http://localhost:3000',
  }),
);

app.use(express.json());

//Greeting Endpoint
app.get('/', (req, res) => {
  res.send('Welcome to Library API');
});

// Get All Books
app.get('/books', (req, res) => {
  console.log('I got the request');
  res.send(Books);
});

//localhost:8000/books

//Get Book By ID
app.get('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);

  const fetchedBook = Books.find((book) => book.id === bookId);

  if (!fetchedBook) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  res.json(fetchedBook);
});

// Create a new Book
app.post('/books', (req, res) => {
  const { title, author, quantity, category } = req.body;
  console.log('🚀 ~ quantity:', quantity);
  if (!title || !author) {
    return res.status(400).json({
      message: 'Title and Author are required',
    });
  }

  if (Number(quantity) < 0) {
    return res.status(400).json({
      message: 'Quantity should be greater than or equal to zero',
    });
  }
  const newBook = {
    id: Math.max(0, ...Books.map((book) => book.id)) + 1,
    title,
    author: author,
    quantity: Number(quantity),
    category,
  };

  Books.push(newBook);

  return res.status(201).json({
    message: 'Book Created Successfully',
    book: newBook,
  });
});

// Update a book by ID
app.put('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);
  const fetchedBook = Books.find((book) => book.id === bookId);

  if (!fetchedBook) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const { title, author, quantity, category } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: 'Title and Author are required',
    });
  }

  if (Number(quantity) < 0) {
    return res.status(400).json({
      message: 'Quantity should be greater than or equal to zero',
    });
  }

  const updatedBook = {
    id: bookId,
    title,
    author,
    quantity,
    category: category ?? fetchedBook.category,
  };

  const bookIndex = Books.findIndex((book) => book.id === bookId);
  Books[bookIndex] = updatedBook;

  return res.json({
    message: 'Book partially updated successfully',
    book: updatedBook,
  });
});

// Update a book partially by ID
app.patch('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);
  const fetchedBook = Books.find((book) => book.id === bookId);

  if (!fetchedBook) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const { title, author, quantity, category } = req.body;

  if (title !== undefined) fetchedBook.title = title;
  if (author !== undefined) fetchedBook.author = author;
  if (category !== undefined) fetchedBook.category = category;

  if (quantity !== undefined) {
    if (Number(quantity) < 0) {
      return res.status(400).json({
        message: 'Quantity should be greater than or equal to zero',
      });
    }
    fetchedBook.quantity = quantity;
  }

  return res.json({
    message: 'Book partially updated successfully',
  });
});

// Delete a book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);

  const bookIndex = Books.findIndex((book) => book.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  Books.splice(bookIndex, 1);

  res.json({
    message: 'Book deleted successfully',
  });
});

app.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});
