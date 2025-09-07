const config = require('config');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  // Check for token in 'x-auth-token' header or fallback to 'Authorization' header
  const token =
    req.header('x-auth-token') ||
    req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).send('Access denied. No token provided.');
  }
  try {
    const jwtPrivateKey = config.get('jwtPrivateKey');
    if (!jwtPrivateKey) {
      return res
        .status(500)
        .send('Internal server error. jwtPrivateKey is not defined.');
    }
    const decoded = jwt.verify(token, jwtPrivateKey);
    req.user = decoded;
    next();
  } catch (ex) {
    return res.status(400).send('Invalid token. Authentication failed.');
  }
};

module.exports = auth;
