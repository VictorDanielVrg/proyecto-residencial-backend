const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configuración de la conexión a PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME,     // control_residential
  process.env.DB_USER,     // postgres
  process.env.DB_PASSWORD, // Tu contraseña
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false, // Para que no llene la consola de texto innecesario
  }
);

// Función para probar la conexión
const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('¡Conexión exitosa a la base de datos PostgreSQL!');
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error.message);
    process.exit(1); // Detiene la app si no se puede conectar
  }
};

module.exports = { sequelize, conectarDB };