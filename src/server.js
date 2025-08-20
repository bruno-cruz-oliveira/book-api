const express = require('express');
const bookRouter = require('./routes/bookRouter');
const connectDB = require('./config/dbConnect');

require('dotenv').config();

// !Express instance
const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(express.json()); //pass JSON data

// Routes
app.use('/api/v1/books', bookRouter);

// ! Start the server
app.listen(process.env.PORT, () => {
  console.log(`[server] Server is running on the port: ${process.env.PORT}`);
});
