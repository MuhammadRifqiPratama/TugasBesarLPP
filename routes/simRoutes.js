const express = require('express');
const simController = require('../controllers/simController');

const router = express.Router();

router.get('/', simController.tampilForm);
router.post('/', simController.jalankan);
router.post('/run', simController.jalankan);

module.exports = router;