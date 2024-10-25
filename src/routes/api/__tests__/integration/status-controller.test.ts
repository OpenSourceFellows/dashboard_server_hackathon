import request from 'supertest';
import app from '@/app.ts';

describe('StatusController', () => {
  describe('get', () => {
    test('it returns a 200 code', async () => {
      const response = await request(app).get('/api/status');
      
      expect(response.statusCode).toBe(200);
    });
  });
});
