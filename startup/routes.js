const express = require('express');
const genres = require('../routes/genres');
const users = require('../routes/users');
const upload = require('../routes/upload');
const auth = require('../routes/auth');
const customers = require('../routes/customers');
const movies = require('../routes/movies');
const rentals = require('../routes/rentals');
const home = require('../routes/home');
const error = require('../middleware/error');

module.exports = function (app) {
  app.use(express.json());
  app.use('/api/users', users);
  app.use('/api/upload', upload);
  app.use('/api/auth', auth);
  app.use('/api/genres', genres);
  app.use('/api/customers', customers);
  app.use('/api/movies', movies);
  app.use('/api/rentals', rentals);
  app.use('/', home);
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static('public'));
  app.use(error);
};
