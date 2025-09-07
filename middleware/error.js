const winston = require('winston');
//const logger = require('../server');
const { combine, json, timestamp, errors, prettyPrint, printf, colorize } =
  winston.format;
const logger = require('../startup/logging');
module.exports = function (error, req, res, next) {
  logger.error(error.message, error);
  res.status(500).send('something wnt Wrong');
};
