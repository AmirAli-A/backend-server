const express = require('express');
const router = express.Router();
const { Genre, genreSchema, joiSchema } = require('../models/genre');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Define a consistent error message
const GENRE_NOT_FOUND_MESSAGE = 'The requested genre was not found.';

// GET all genres, sorted by name
router.get('/', async (req, res) => {
  const genres = await Genre.find().sort({ name: 1 });
  res.send(genres);
});

// GET a specific genre by ID
router.get('/:id', async (req, res) => {
  const exactGenre = await Genre.findById(req.params.id);
  if (!exactGenre) return res.status(404).send(GENRE_NOT_FOUND_MESSAGE);
  res.send(exactGenre);
});

// POST a new genre
router.post('/', auth, async (req, res) => {
  const { error } = joiSchema.validate(req.body);
  if (error) {
    return res.status(400).send(error.message);
  }

  // Create and save the new genre
  const newGenre = new Genre({
    name: req.body.name,
  });
  try {
    await newGenre.save();
    res.send(newGenre);
  } catch (error) {
    console.log(error.message);
  }
});

// PUT (update) an existing genre by ID
router.put('/:id', async (req, res) => {
  try {
    const { error } = joiSchema.validate(req.body);
    if (error) {
      return res.status(400).send(error.message);
    }
    const exactGenre = await Genre.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
      },
      { new: true }
    );
    if (!exactGenre) return res.status(404).send(GENRE_NOT_FOUND_MESSAGE);

    res.send(exactGenre);
  } catch (error) {
    console.error('Error updating genre:', error.message);
    res.status(500).send('An error occurred while updating the genre.');
  }
  // Validate the request body

  // Update the genre and save it
});

// DELETE a genre by ID
router.delete('/:id', [auth, admin], async (req, res) => {
  // Find and delete the genre by ID
  const exactGenre = await Genre.findByIdAndDelete(req.params.id);
  if (!exactGenre) return res.status(404).send('your genre was not found');

  res.send(exactGenre);
});

module.exports = router;
