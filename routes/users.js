const auth = require('../middleware/auth');
const config = require('config');
const bcrypt = require('bcrypt');
const express = require('express');
const { schema, User } = require('../models/user');
const router = express.Router();
const _ = require('lodash');
const jwt = require('jsonwebtoken');

router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.send(user);
});
router.post('/', async (req, res) => {
  try {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).send('bad request');
    }
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).send('user already registerd');
    }

    const newUser = new User(_.pick(req.body, ['name', 'email', 'password']));
    const token = newUser.generateAuthToken();
    res
      .header('x-auth-token', token)
      .send(_.pick(newUser, ['_id', 'name', 'email']));
    const salt = await bcrypt.genSalt(10);
    newUser.password = await bcrypt.hash(newUser.password, salt);
    await newUser.save();
  } catch (error) {
    console.log(error.message);
  }
});

module.exports = router;
