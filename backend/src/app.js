const express = require('express');
const bodyParser = require('body-parser');
const clientRoutes = require('./routes/clients');

const app = express();

// Middlewares
app.use(bodyParser.json());

// Routes
app.use('/api', clientRoutes);

// Root
app.get('/', (req, res) => {
  res.send('Module Gestion des Clients - API');
});

module.exports = { app };