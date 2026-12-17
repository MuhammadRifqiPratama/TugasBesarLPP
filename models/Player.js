const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Player = sequelize.define('Player', {
  nama_manajer: {
    type: DataTypes.STRING,
    allowNull: false
  },
  departemen: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'PPIC'
  },
  level_tier: {
    type: DataTypes.STRING,
    defaultValue: 'Junior Planner'
  }
});

module.exports = Player;