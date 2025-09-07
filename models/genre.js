const Joi = require('joi');
const mongoose = require('mongoose');
const schema = Joi.object({
  name: Joi.string().min(5).max(50).required(),
});
const genreSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 5,
    maxlength: 50,
  },
});
const Genre = new mongoose.model('Genre', genreSchema);

exports.genreSchema = genreSchema;
exports.Genre = Genre;
exports.joiSchema = schema;
