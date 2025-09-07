const Joi = require('joi');
const { default: mongoose } = require('mongoose');
const jwt = require('jsonwebtoken');
const config = require('config');

const schema = Joi.object({
  name: Joi.string().min(2).max(25).required(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    uinque: true,
  },
  password: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  mobile: {
    type: Number,
    required: true,
  },
  shoppingCart: {
    type: Array,
  },
  isAdmin: Boolean,
});
userSchema.methods.generateAuthToken = function () {
  const token = jwt.sign(
    { _id: this._id, isAdmin: this.isAdmin },
    config.get('jwtPrivateKey')
  );
  return token;
};
const User = mongoose.model('User', userSchema);

(exports.schema = schema), (exports.User = User);
