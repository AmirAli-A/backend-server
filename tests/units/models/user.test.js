const { default: mongoose } = require('mongoose');
const { User } = require('../../../models/user');
const jwt = require('jsonwebtoken');
const config = require('config');
describe('generating auth token', () => {
  it('should return token with given property', () => {
    const payload = {
      _id: new mongoose.Types.ObjectId().toHexString(),
      isAdmin: true,
    };
    const user = new User(payload);
    const token = user.generateAuthToken();
    const decoded = jwt.verify(token, config.get('jwtPrivateKey'));
    console.log(decoded);
    expect(decoded).toMatchObject(payload);
  });
});
