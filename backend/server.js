require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const urlRoutes = require('./routes/urls');
const { createUrlLimiter } = require('./middlewares/rateLimiting');

const app = express();
const PORT = process.env.PORT;
const mongoDBURL = process.env.MONGODB_URL;

mongoose.connect(mongoDBURL, {})
  .then(() => {
    console.log('Connected to mongoDB successfully');
    app.listen(PORT, () => {
      console.log(`Server started at port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log('MONGODB connect error', err);
  });

app.use(express.json());
app.use(createUrlLimiter); // Apply rate limiting to all routes

app.get('/', (req, res) => {
  res.send('URL Shortener API - Ready!');
});

// Use URL routes
app.use('/', urlRoutes);

module.exports = app;
