const request = require('supertest');
const app = require('../src/app');

describe('Aplicación Hola Mundo', () => {
  describe('GET /', () => {
    it('debería devolver un mensaje de Hola Mundo', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Hola Mundo!');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('version', '1.0.0');
    });

    it('debería devolver un JSON válido', async () => {
      const response = await request(app)
        .get('/')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toBeDefined();
    });
  });

  describe('GET /health', () => {
    it('debería devolver status OK', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message', 'Aplicación funcionando correctamente');
    });
  });

  describe('GET /info', () => {
    it('debería devolver información de la aplicación', async () => {
      const response = await request(app)
        .get('/info')
        .expect(200);

      expect(response.body).toHaveProperty('name', 'Hola Mundo App');
      expect(response.body).toHaveProperty('version', '1.0.0');
      expect(response.body).toHaveProperty('description');
      expect(response.body).toHaveProperty('author', 'Emilio');
    });
  });

  describe('GET /ruta-inexistente', () => {
    it('debería devolver error 404 para rutas no encontradas', async () => {
      const response = await request(app)
        .get('/ruta-inexistente')
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Ruta no encontrada');
      expect(response.body).toHaveProperty('message', 'La ruta solicitada no existe');
    });
  });
});
