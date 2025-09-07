const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  quantity: { type: Number, default: 1 },
});

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [cartItemSchema],
  lastUpdated: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Cart', cartSchema);
