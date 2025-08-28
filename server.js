//add description to every code

// Import the express module
const express = require('express');

// Import the dotenv module. It is used for loading environment variables from a .env file
const dotenv = require('dotenv').config();

// Create an instance of the express application
const app = express();

// Define the port number. process.env.PORT is used to get the port number from the environment variables
const port = process.env.PORT || 5000;


// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// Middleware to parse JSON request bodies
app.use(express.json());
// adding middleware
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use(require('./middleware/errorHandler'));
