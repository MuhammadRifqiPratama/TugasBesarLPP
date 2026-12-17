const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SimulationLog = sequelize.define('SimulationLog', {
  skenario: {
    type: DataTypes.STRING,
    allowNull: false
  },
  mean_flow_pemain: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  mean_flow_optimal: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  skor_efisiensi: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  badge_diraih: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = SimulationLog;