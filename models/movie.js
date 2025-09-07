const Joi = require('joi');
const { default: mongoose } = require('mongoose');
const { genreSchema } = require('./genre');
const joiSchema = Joi.object({
  title: Joi.string().required().max(30).min(5),
  price: Joi.number().required(),
  dailyRentalRate: Joi.number().required(),
  genre: Joi.objectId().required(),
  numberInStock: Joi.number().required(),
  image: Joi.string().required(),
});

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    // //required: [true, 'name is required'],
    uniq: true,
    maxlength: 30,
    minlength: 5,
  },
  genre: {
    type: genreSchema,
    required: true,
    //required: true,
  },
  numberInStock: {
    type: Number,
    required: true,
    min: 0,
  },
  dailyRentalRate: {
    type: Number,
    required: true,
    min: 0,
  },
  image: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
});

const Movie = new mongoose.model('Movie', movieSchema);

exports.Movie = Movie;
exports.movieSchema = movieSchema;
exports.joiSchema = joiSchema;
