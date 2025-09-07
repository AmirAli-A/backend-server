const config = require('config');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const Joi = require('joi');
const express = require('express');
const { User } = require('../models/user');
const router = express.Router();
const _ = require('lodash');

const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
router.post('/', async (req, res) => {
  try {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).send('bad request');
    }
    let user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).send('invalid email or password');
    }
    const validPassword = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!validPassword) {
      return res.status(400).send('invalid email or password');
    }
    const token = user.generateAuthToken();
    res.header('x-auth-token', token).send('login');
  } catch (error) {
    console.log(error.message);
  }
});

module.exports = router;
