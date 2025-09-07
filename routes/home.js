const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'my express router', h1: 'Hello Gellols' });
});

module.exports = router;
