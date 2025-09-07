const Joi = require('joi'); // For input validation
const mongoose = require('mongoose');

const schema = Joi.object({
  isGold: Joi.boolean().required(),
  name: Joi.string().required().min(2).max(20),
  phone: Joi.string().required(),
});
const customerSchema = mongoose.Schema({
  isGold: {
    type: Boolean,
    required: true,
  },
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
});
const Customer = mongoose.model('Customer', customerSchema);

exports.Customer = Customer;
exports.schema = schema;
exports.customerSchema = customerSchema;
