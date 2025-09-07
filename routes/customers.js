const express = require('express');
const router = express.Router();
const { Customer, schema } = require('../models/customer');

router.get('/', async (req, res) => {
  try {
    const customers = await Customer.find().sort({ name: 1 });
    res.send(customers);
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.status(500).send('An unexpected error occurred.');
  }
});
router.get('/:id', async (req, res) => {
  try {
    const customers = await Customer.findById(req.params.id);
    res.send(customers);
  } catch (error) {
    res.send(error.message);
  }
});

router.post('/', async (req, res) => {
  try {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).send(error.message);
    }

    const newCustomer = new Customer({
      isGold: value.isGold,
      name: value.name,
      phone: value.phone,
    });
    await newCustomer.save();
    res.send(newCustomer);
  } catch (error) {
    res.send(error.message);
  }
});
router.put('/:id', async (req, res) => {
  try {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).send(error.message);
    }

    const customers = await Customer.findByIdAndUpdate(
      req.params.id,
      {
        isGold: req.body.isGold,
        name: req.body.name,
        phone: req.body.phone,
      },
      { new: true }
    );
    res.send(customers);
  } catch (error) {
    res.send(error.message);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const customers = await Customer.findByIdAndDelete(req.params.id);
    res.send(customers);
  } catch (error) {
    res.send(error.message);
  }
});

module.exports = router;
