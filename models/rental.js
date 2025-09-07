const Joi = require('joi');
const { default: mongoose } = require('mongoose');

const joiSchema = Joi.object({
  customerId: Joi.objectId().required(),
  movieId: Joi.objectId().required(),
  dateOut: Joi.date(),
});

const rentalSchema = new mongoose.Schema({
  customer: {
    type: new mongoose.Schema({
      name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 20,
      },
      phone: {
        type: String,
        required: true,
      },
      isGold: {
        type: Boolean,
        required: true,
      },
    }),
    required: true,
  },
  movie: {
    type: new mongoose.Schema({
      title: {
        type: String,
        required: true,
      },
      dailyRentalRate: {
        type: Number,
        required: true,
      },
      numberInStock: {
        type: Number,
        required: true,
      },
    }),
    required: true,
  },
  dateOut: {
    type: Date,
    required: true,
  },
});

const Rental = new mongoose.model('Rental', rentalSchema);

exports.Rental = Rental;
exports.rentalSchema = rentalSchema;
exports.joiSchema = joiSchema;
