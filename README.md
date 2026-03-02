MODULE GESTION DES CLIENTS 

Prototype MVP du module 1 ERP interne (cas de SEPEFREI): Gestion des clients (CRUD, filtres simples, stats).

Contexte
SEPEFREI souhaite à terme développer un ERP interne centralisant la gestion de ses activités: études, clients, intervenants, facturation et suivi administratif. Ce prototype se concentre sur le module "Gestion des clients" avec une logique CRUD et des outils de filtrage, prêt à être étendu et industrialisé.

Objectifs
- CRUD complet pour les clients
- Champs: nom, contact, entreprise, adresse e-mail, statut (prospect, actif, inactif)
- Recherche/Filtrage par nom, entreprise et statut
- Bonus: affichage de statistiques simples (nombre de clients actifs, inactifs, prospects)

Technologies
- Backend: Node.js / Express
- Base de données: SQLite (persistante via fichier local)
- Frontend: React (interface minimaliste pour démonstration)
- Tests: Jest (unitaires/intégration)
- Conteneurisation: Docker (docker-compose pour Backend + Frontend)
- Documentation: README.md et fichiers de configuration
- Bonnes pratiques: séparation code/monade métier, gestion des erreurs, tests, logs

Structure du projet
- backend/
  - src/
    - index.js
    - db.js
    - models/
      - client.js
    - routes/
      - clients.js
    - controllers/
      - clientsController.js
  - tests/
    - clients.test.js
  - package.json
  - Dockerfile
- frontend/
  - src/
    - App.js
    - components/
      - ClientList.js
      - ClientForm.js
    - api.js
  - package.json
  - Dockerfile
- docker-compose.yml
- README.md (ce fichier)
- SYNTHÈSE_PROJET.md
