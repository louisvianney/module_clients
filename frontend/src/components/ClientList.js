import React from 'react';

function ClientList({ clients, onDelete, onEdit }) {
  if (!clients || clients.length === 0) {
    return <div>Aucun client pour le moment.</div>;
  }

  return (
    <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th>Nom</th>
          <th>Entreprise</th>
          <th>Email</th>
          <th>Contact</th>
          <th>Statut</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((c) => (
          <tr key={c.id}>
            <td>{c.nom}</td>
            <td>{c.entreprise}</td>
            <td>{c.email}</td>
            <td>{c.contact}</td>
            <td>{c.statut}</td>
            <td>
              <button onClick={() => onEdit && onEdit(c)}>Éditer</button>{' '}
              <button onClick={() => onDelete && onDelete(c.id)}>Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ClientList;
