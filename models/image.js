const Joi = require('joi');
const { default: mongoose } = require('mongoose');

const joiSchema = Joi.object({
  data: Joi.string().required(),
});

const imageSchema = new mongoose.Schema({
  data: {
    type: String,
    required: true,
  },
});

const Image = new mongoose.model('Image', imageSchema);

exports.Image = Image;
exports.imageSchema = imageSchema;
exports.joiSchema = joiSchema;
