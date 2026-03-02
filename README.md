# Module ERP Interne – Gestion des Clients (SEPEFREI)

Prototype réalisé dans le cadre de la **MES N°2** pour le module *Gestion des Clients* – Master 1 Cybersécurité & Cloud – EFREI Paris.

---

## Présentation du projet

Ce projet correspond au développement d’un module CRM interne permettant la gestion des clients via une API REST.

Le backend est développé en **Node.js avec Express** et utilise **SQLite** comme base de données locale.  
Les tests automatisés sont réalisés avec **Jest** et **Supertest**.

---

## Périmètre fonctionnel couvert

Le prototype couvre un module CRM complet avec :

- CRUD des clients
- Gestion des statuts (prospect, client, etc.)
- Validation JSON côté backend
- Architecture REST structurée
- Tests automatisés des endpoints

### Endpoints disponibles

| Méthode | Route | Description |
|----------|--------|------------|
| POST | /api/clients | Création d’un client |
| GET | /api/clients | Liste des clients |
| GET | /api/clients/:id | Détail d’un client |
| PUT | /api/clients/:id | Mise à jour d’un client |
| DELETE | /api/clients/:id | Suppression d’un client |

---

# 1. Architecture et conception

Séparation claire des responsabilités :

- `app.js` → configuration de l’application Express
- `index.js` → lancement du serveur
- `routes/clients.js` → gestion des routes API
- `test/` → tests automatisés

Principes appliqués :

- séparation application / serveur (facilite les tests)
- export de l’instance Express pour Supertest
- middleware JSON centralisé
- gestion cohérente des codes HTTP (200, 201, 204, 404)

Architecture REST conforme aux bonnes pratiques.

---

# 2. Logique métier du backend

Fonctionnalités implémentées :

- Création d’un client avec génération d’ID
- Récupération liste complète
- Récupération par ID
- Mise à jour partielle
- Suppression d’un client

Contraintes métier :

- gestion du statut client
- validation des données JSON
- réponses API uniformisées

Limites actuelles :

- pas d’authentification
- pas de pagination
- validation avancée non implémentée
- base SQLite locale non conteneurisée

---

# 3. Tests automatisés

Frameworks utilisés :

- Jest
- Supertest

Couverture :

- Test POST création
- Test GET liste
- Test GET détail
- Test PUT mise à jour
- Test DELETE suppression

Les tests utilisent directement l’instance Express exportée (sans démarrage du serveur).

Exécution :

```bash
npm test
```

---

# 4. Qualité et industrialisation

Présent :

- Structure modulaire
- Scripts npm clairs
- .gitignore configuré
- README documenté
- Séparation app / serveur
- Tests automatisés

Améliorations possibles :

- Dockerisation
- CI/CD GitHub Actions
- Migration vers PostgreSQL
- Couverture de tests étendue

---

# Démarrage rapide (local)

Installation des dépendances :

```bash
npm install
```

Lancement du serveur :

```bash
npm start
```

Accès :

```
http://localhost:3000
```

Exécution des tests :

```bash
npm test
```

---

# Arborescence du projet

```
backend/
│
├── src/
│   ├── app.js
│   ├── index.js
│   └── routes/
│       └── clients.js
│
├── test/
│   └── clients.test.js
│
├── package.json
├── .gitignore
└── README.md
```

---

# Auteur

Ulrich Vianney FOKAM  
Master 1 Cybersécurité & Cloud  
EFREI Paris  
