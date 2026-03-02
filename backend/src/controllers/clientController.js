const { initDb } = require('../db');
const Client = require('../models/client');

async function getAll(req, res) {
  const db = await initDb();
  const q = req.query.q;
  const statut = req.query.statut;
  let sql = 'SELECT * FROM clients';
  const params = [];
  const wheres = [];
  if (q) {
    wheres.push('(nom LIKE ? OR entreprise LIKE ? OR email LIKE ?)');
    const like = `%${q}%`;
    params.push(like, like, like);
  }
  if (statut) {
    wheres.push('statut = ?');
    params.push(statut);
  }
  if (wheres.length) sql += ' WHERE ' + wheres.join(' AND ');

  const rows = await db.all(sql, params);
  const results = rows.map(r => new Client(r));
  res.json(results);
}

async function getById(req, res) {
  const db = await initDb();
  const id = req.params.id;
  const row = await db.get('SELECT * FROM clients WHERE id = ?', [id]);
  if (!row) return res.status(404).json({ error: 'Client not found' });
  res.json(new Client(row));
}

async function create(req, res) {
  const db = await initDb();
  const { nom, contact, entreprise, email, statut } = req.body;
  if (!nom) return res.status(400).json({ error: 'Nom is required' });

  const result = await db.run(
    'INSERT INTO clients (nom, contact, entreprise, email, statut) VALUES (?, ?, ?, ?, ?)',
    [nom, contact, entreprise, email, statut || 'prospect']
  );
  const newId = result.lastID;
  const row = await db.get('SELECT * FROM clients WHERE id = ?', [newId]);
  res.status(201).json(new Client(row));
}

async function update(req, res) {
  const db = await initDb();
  const id = req.params.id;
  const { nom, contact, entreprise, email, statut } = req.body;
  const existing = await db.get('SELECT * FROM clients WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Client not found' });

  const updatedAt = new Date().toISOString();
  await db.run(
    'UPDATE clients SET nom = ?, contact = ?, entreprise = ?, email = ?, statut = ?, updated_at = ? WHERE id = ?',
    [nom ?? existing.nom, contact ?? existing.contact, entreprise ?? existing.entreprise, email ?? existing.email, statut ?? existing.statut, updatedAt, id]
  );
  const row = await db.get('SELECT * FROM clients WHERE id = ?', [id]);
  res.json(new Client(row));
}

async function remove(req, res) {
  const db = await initDb();
  const id = req.params.id;
  const existing = await db.get('SELECT * FROM clients WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Client not found' });

  await db.run('DELETE FROM clients WHERE id = ?', [id]);
  res.status(204).send();
}

async function getStats(req, res) {
  const db = await initDb();
  const active = await db.get('SELECT COUNT(*) as c FROM clients WHERE statut = ?', ['actif']);
  const inactive = await db.get('SELECT COUNT(*) as c FROM clients WHERE statut = ?', ['inactif']);
  const prospects = await db.get('SELECT COUNT(*) as c FROM clients WHERE statut = ?', ['prospect']);
  res.json({
    actifs: active.c,
    inactifs: inactive.c,
    prospects: prospects.c
  });
}

module.exports = { getAll, getById, create, update, remove, getStats };
