import React, { useEffect, useState } from 'react';
import { fetchClients, fetchStats, createClient, updateClient, deleteClient } from './api';

function App() {
  const [clients, setClients] = useState([]);
  const [stats, setStats] = useState({ actifs: 0, inactifs: 0, prospects: 0 });
  const [form, setForm] = useState({ nom: '', contact: '', entreprise: '', email: '', statut: 'prospect' });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await fetchClients();
    setClients(data);
    const s = await fetchStats();
    setStats(s);
  }

  async function submit() {
    if (!form.nom) return;
    await createClient(form);
    setForm({ nom: '', contact: '', entreprise: '', email: '', statut: 'prospect' });
    await load();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Gestion des clients</h1>
      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h2>Ajouter / Modifier</h2>
          <input placeholder="Nom" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
          <input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
          <input placeholder="Entreprise" value={form.entreprise} onChange={e => setForm({ ...form, entreprise: e.target.value })} />
          <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <select value={form.statut} onChange={e => setForm({ ...form, statut: e.target.value })}>
            <option value="prospect">Prospect</option>
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
          </select>
          <button onClick={submit}>Ajouter</button>
        </div>
        <div style={{ width: 300 }}>
          <h2>Statistiques</h2>
          <div>Actifs: {stats.actifs}</div>
          <div>Inactifs: {stats.inactifs}</div>
          <div>Prospects: {stats.prospects}</div>
        </div>
      </div>

      <h2>Liste des clients</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Nom</th><th>Entreprise</th><th>Email</th><th>Contact</th><th>Statut</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.id}>
              <td>{c.nom}</td>
              <td>{c.entreprise}</td>
              <td>{c.email}</td>
              <td>{c.contact}</td>
              <td>{c.statut}</td>
              <td>
                {/* Pour simplifier, pas de formulaire d’édition détaillé ici */}
                <button onClick={async () => {
                  // Suppression rapide comme démonstration
                  await deleteClient(c.id);
                  await load();
                }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
