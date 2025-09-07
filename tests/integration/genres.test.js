let server;
const request = require('supertest');

describe('/api/genres', () => {
  beforeAll(() => {
    server = require('../../server');
  });
  afterAll(() => {
    server.close();
  });
  describe('GET/', () => {
    it('should return list of genres', async () => {
      const res = await request(server).get('/api/genres');
      expect(res.status).toBe(200);
    });
  });
});
