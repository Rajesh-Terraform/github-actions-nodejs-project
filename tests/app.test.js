const request = require('supertest');
const server = require('../app');

describe('Node.js Application Tests', () => {

    afterAll(() => {
        server.close();
    });

    test('Application should return HTTP 200', async () => {
        const response = await request(server).get('/');

        expect(response.statusCode).toBe(200);
    });

    test('Application should display Hello Rajesh', async () => {
        const response = await request(server).get('/');

        expect(response.text).toContain('Hello Rajesh!');
    });

});  