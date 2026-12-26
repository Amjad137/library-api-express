import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bookRouter from './routes/book.route.js';
import connectDB from './config/db.js';

const app = express();

//use -> middleware
app.use(
  cors({
    origin: 'http://localhost:3000',
  }),
);

app.use(express.json());

app.get('/health', (req, res) => {
  res.send('Welcome to Library API');
});

app.use('/books', bookRouter);

const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT || 8000, () => {
    console.log(
      `Server is running on http://localhost:${process.env.PORT || 8000}`,
    );
  });
};

startServer();
