const { Sequelize } = require('sequelize');

// Membuat instance koneksi Sequelize ke file database.sqlite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // File database akan otomatis dibuat di folder utama proyek
  logging: false // Ubah ke console.log jika ingin melihat query SQL di terminal
});

module.exports = sequelize;