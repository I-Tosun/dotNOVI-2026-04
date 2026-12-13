import { jest } from '@jest/globals';

jest.unstable_mockModule('../src/db.js', () => ({
    default: null,
    query: jest.fn(),
    getClient: jest.fn(),
    healthCheck: jest.fn().mockResolvedValue(true),
}));

const { default: app } = await import('../src/index.js');
const request = (await import('supertest')).default;

describe('GET /about', () => {          // groep tests over één onderwerp
    it('it should return about page', async () => {   // één test
        const response = await request(app).get('/about').expect(200);
        expect(response.body.name).toBe('dotNovi');   // controleer de inhoud
    });
});