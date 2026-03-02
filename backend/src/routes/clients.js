const express = require('express');
const router = express.Router();
const ctl = require('../controllers/clientsController');

router.get('/clients', ctl.getAll);
router.get('/clients/:id', ctl.getById);
router.post('/clients', ctl.create);
router.put('/clients/:id', ctl.update);
router.delete('/clients/:id', ctl.remove);
router.get('/stats', ctl.getStats);

module.exports = router;
