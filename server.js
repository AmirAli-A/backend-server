const Joi = require('joi');
Joi.objectId = require('joi-objectid')(Joi);
const debug = require('debug')('app:startup');
const express = require('express');
const logger = require('./startup/logging');
const cors = require('cors');

const app = express();
app.use(
  cors(
    {
      origin: 'http://localhost:3000',
    }
    // Adjust the origin as needed
  )
); // Enable CORS for all routes
require('./startup/config')();
require('./startup/logging');
require('./startup/routes')(app);
require('./startup/db')();

const port = process.env.PORT || 8008; // Use a different port
app.listen(port, () => logger.info(`Listening on port ${port}...`));

// console.log(`NODE_ENV:${process.env.NODE_ENV}`);
// console.log(`app:${app.get('env')}`);

// if (app.get('env') === 'development') {
//   app.use(helmet());
//   app.use(morgan('tiny'));
//   debug('morgan enable  . . .');
// }
// app.set('view engine', 'pug');
// app.set('views', './views');
//module.exports = logger;
