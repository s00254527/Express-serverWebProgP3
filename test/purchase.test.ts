import request from 'supertest';
import { vi } from 'vitest';
import { Types } from 'mongoose';
import { AuthService } from '../src/services/auth';
import { app } from '../src/app';

vi.mock('../src/services/PurchaseService', () => ({
  PurchaseService: class {
    getAllPurchases = vi.fn().mockResolvedValue([]);
  },
}));

describe('GET /purchases', () => {
  it('returns all purchases', async () => {
    const authService = new AuthService();
    const token = authService.createToken({
      sub: new Types.ObjectId().toString(),
      email: 'test@example.com',
      name: 'Test User',
    });

    const response = await request(app)
      .get('/api/v1/purchases')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});