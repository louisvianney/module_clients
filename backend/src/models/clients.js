class Client {
  constructor({ id, nom, contact, entreprise, email, statut, created_at, updated_at }) {
    this.id = id;
    this.nom = nom;
    this.contact = contact;
    this.entreprise = entreprise;
    this.email = email;
    this.statut = statut;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}

module.exports = Client;
