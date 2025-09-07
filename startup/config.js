const logger = require('./logging');
const config = require('config');

module.exports = function () {
  if (!config.get('jwtPrivateKey')) {
    logger.error('FATAL ERROR: jwtPrivateKey is not defined.');
    //process.exit(1);
  }
};
