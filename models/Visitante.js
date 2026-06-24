const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Visitante = sequelize.define('Visitante', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: "El nombre es obligatorio y no puede estar vacío"
      }
    }
  },
  motivo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telefono: {
    type: DataTypes.STRING,
    allowNull: false
  }
});
module.exports = Visitante;