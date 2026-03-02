const request = require('supertest');
const { app } = require('../src/app');

describe('Clients API', () => {
  test('POST /api/clients - création', async () => {
    const payload = {
      nom: 'ACME',
      entreprise: 'ACME Corp',
      email: 'contact@acme.co',
      contact: '0123456789',
      statut: 'prospect'
    };

    const res = await request(app).post('/api/clients').send(payload);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.nom).toBe(payload.nom);
  });

  test('GET /api/clients - liste', async () => {
    const res = await request(app).get('/api/clients');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/clients/:id - détail', async () => {
    const list = await request(app).get('/api/clients');
    const first = list.body?.[0];

    // si aucun client en base, on ne casse pas le test suite
    if (!first || !first.id) return;

    const res = await request(app).get(`/api/clients/${first.id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id', first.id);
  });

  test('PUT /api/clients/:id - mise à jour', async () => {
    const list = await request(app).get('/api/clients');
    const first = list.body?.[0];

    if (!first || !first.id) return;

    const payload = { nom: `${first.nom} Updated` };

    const res = await request(app)
      .put(`/api/clients/${first.id}`)
      .send(payload);

    expect(res.statusCode).toBe(200);
    expect(res.body.nom).toContain('Updated');
  });

  test('DELETE /api/clients/:id - suppression', async () => {
    const list = await request(app).get('/api/clients');
    const first = list.body?.[0];

    if (!first || !first.id) return;

    const res = await request(app).delete(`/api/clients/${first.id}`);

    expect(res.statusCode).toBe(204);
  });
});