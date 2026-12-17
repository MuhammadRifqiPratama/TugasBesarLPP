const sequelize = require('../config/database');
const Player = require('./Player');
const SimulationLog = require('./SimulationLog');

// Relasi One-to-Many: 1 Player memiliki banyak riwayat simulasi
Player.hasMany(SimulationLog, {
  foreignKey: 'playerId',
  onDelete: 'CASCADE' // Jika profil player dihapus, riwayat skornya ikut terhapus
});

SimulationLog.belongsTo(Player, {
  foreignKey: 'playerId'
});

module.exports = {
  sequelize,
  Player,
  SimulationLog
};