const express = require('express');
const simController = require('../controllers/simController');

const router = express.Router();

router.get('/', simController.tampilForm);
router.post('/', simController.jalankan);

module.exports = router; // di app.js: app.use('/simulasi', simRoutes)
