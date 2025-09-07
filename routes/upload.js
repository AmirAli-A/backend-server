const express = require('express');
const router = express.Router();
const Joi = require('joi');
const multer = require('multer');
const { joiSchema } = require('../models/image');
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    // const { error, value } = await joiSchema.validateAsync(req.body);
    // if (error) {
    //   res.status(400).send('Bad Request!');
    //   return;
    // }

    res.json({ body: req.body, file: req.file });
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
    return;
  }
});

module.exports = router;
