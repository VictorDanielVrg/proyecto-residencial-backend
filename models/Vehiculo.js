const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Vehiculo = sequelize.define('Vehiculo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  marca: {
    type: DataTypes.STRING,
    allowNull: false
  },
  placas: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Vehiculo;