const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { joiSchema, Movie, movieSchema } = require('../models/movie');
const { genreSchema, Genre } = require('../models/genre');

router.get('/', async (req, res) => {
  const movies = await Movie.find().sort({ title: 1 });
  res.send(movies);
});

router.post('/', async (req, res) => {
  try {
    const { error, value } = await joiSchema.validateAsync(req.body);
    if (error) {
      res.status(400).send('bad Request !');
      return;
    }
    const genre = await Genre.findById(req.body.genre);
    if (!genre) {
      return res.status(404).send('the genre doesnt exist');
    }
    const newMovie = new Movie({
      title: req.body.title,
      price: req.body.price,
      genre: {
        _id: genre._id,
        name: genre.name,
      },
      numberInStock: req.body.numberInStock,
      dailyRentalRate: req.body.dailyRentalRate,
      image: req.body.image,
    });
    await newMovie.save();
    res.send({ message: 'The movie is saved.', movie: newMovie });
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Internal Server Error');
  }
});

module.exports = router;
