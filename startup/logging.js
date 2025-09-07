require('express-async-errors');
const winston = require('winston');
const { MongoDB } = require('winston-mongodb'); //require('./logger/loggers');

const url = 'mongodb://127.0.0.1:27017/moviedb';
const { combine, json, timestamp, errors, prettyPrint, printf, colorize } =
  winston.format;

const logger = winston.createLogger({
  level: 'info',
  format: combine(
    json(),
    prettyPrint(),
    errors({ stack: true }),
    timestamp(),
    printf(({ timestamp, level, message }) => {
      return `${timestamp}
       ${level}: 
       ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logfile.log', level: 'info' }),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new MongoDB({
      db: url, // your MongoDB connection string
      collection: 'log', // collection name (default is "log")
      level: 'info', // minimum log level for this transport
      //options: { useUnifiedTopology: true }, // MongoDB options
      tryReconnect: true, // optionally try to reconnect if connection fails
    }),
  ],
  exceptionHandlers: [
    new winston.transports.File({ filename: 'exceptions.log' }),
    new winston.transports.Console(),
  ],
  rejectionHandlers: [
    new winston.transports.File({ filename: 'rejections.log' }),
  ],
});

module.exports = logger;
