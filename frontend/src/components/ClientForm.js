import React, { useState, useEffect } from 'react';

function ClientForm({ initial, onSubmit }) {
  const [nom, setNom] = useState('');
  const [contact, setContact] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [email, setEmail] = useState('');
  const [statut, setStatut] = useState('prospect');

  useEffect(() => {
    if (initial) {
      setNom(initial.nom || '');
      setContact(initial.contact || '');
      setEntreprise(initial.entreprise || '');
      setEmail(initial.email || '');
      setStatut(initial.statut || 'prospect');
    }
  }, [initial]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!nom) return;
    onSubmit({
      id: initial?.id,
      nom,
      contact,
      entreprise,
      email,
      statut,
    });
    // Reset après création
    if (!initial?.id) {
      setNom('');
      setContact('');
      setEntreprise('');
      setEmail('');
      setStatut('prospect');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px', maxWidth: 400 }}>
      <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
      <input placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} />
      <input placeholder="Entreprise" value={entreprise} onChange={(e) => setEntreprise(e.target.value)} />
      <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <select value={statut} onChange={(e) => set_statut(e.target.value)}>
        <option value="prospect">Prospect</option>
        <option value="actif">Actif</option>
        <option value="inactif">Inactif</option>
      </select>
      <button type="submit">{initial?.id ? 'Mettre à jour' : 'Ajouter'}</button>
    </form>
  );

  function set_statut(v) {
    setStatut(v);
  }
}

export default ClientForm;
