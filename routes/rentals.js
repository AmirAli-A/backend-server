const express = require('express');
const router = express.Router();
const { joiSchema, Rental } = require('../models/rental');
const { Customer } = require('../models/customer');
const { Movie } = require('../models/movie');

router.post('/', async (req, res) => {
  try {
    const { error } = await joiSchema.validateAsync(req.body);
    if (error) {
      res.status(400).send('bad Request !');
      return;
    }
    const customer = await Customer.findById(req.body.customerId);
    if (!customer) {
      return res.status(404).send('the customer doesnt exist');
    }
    const movie = await Movie.findById(req.body.movieId);

    if (!movie) {
      return res.status(404).send('the movie doesnt exist');
    }

    const newRental = new Rental({
      customer: {
        _id: customer._id,
        name: customer.name,
        phone: customer.phone,
        isGold: customer.isGold,
      },
      movie: {
        _id: movie._id,
        title: movie.title,
        dailyRentalRate: movie.dailyRentalRate,
        numberInStock: movie.numberInStock,
      },
      dateOut: Date.now(),
    });

    await newRental.save();
    movie.numberInStock--;
    await movie.save();
    res.send({ message: 'The rental is saved.', rental: newRental });
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Internal Server Error');
  }
});

module.exports = router;
