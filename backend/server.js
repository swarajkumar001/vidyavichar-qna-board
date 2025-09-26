// backend/server.js

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Load environment variables from .env file
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware setup
app.use(cors());
app.use(express.json()); // Allows parsing of JSON data

// Get the MongoDB URI from your .env file
const uri = process.env.MONGO_URI;
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

const connection = mongoose.connection;
connection.once('open', () => {
    console.log("✅ MongoDB database connection established successfully");
});

// Tell the server to use the routes you created
const questionsRouter = require('./routes/questions');
app.use('/questions', questionsRouter); // All routes in questions.js will be prefixed with /questions

// Start the server
app.listen(port, () => {
    console.log(`🚀 Server is running on port: ${port}`);
});