const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

// Rute Halaman Utama (Read)
router.get('/', playerController.getHomePage);

// Rute Tambah Manajer (Create)
router.post('/players/add', playerController.createPlayer);

// Rute Edit Manajer (Update)
router.post('/players/edit/:id', playerController.updatePlayer);

// Rute Hapus Manajer (Delete)
router.post('/players/delete/:id', playerController.deletePlayer);

module.exports = router;
