const express = require('express');
const { conectarDB, sequelize } = require('./config/db');
require('dotenv').config();

// 1. Importar Modelos (Para que Sequelize cree las tablas)
const Usuario = require('./models/Usuario');
const Visitante = require('./models/Visitante');
const Vehiculo = require('./models/Vehiculo');

const app = express();
const PORT = process.env.PORT || 3000;

// 2. Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Conectar las Rutas de la Aplicación
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/visitantes', require('./routes/visitanteRoutes'));
app.use('/api/vehiculos', require('./routes/vehiculoRoutes'));

// 4. Ruta de prueba inicial
app.get('/', (req, res) => {
  res.send('Servidor del sistema residencial corriendo');
});

// 5. Conectar a PostgreSQL e Iniciar el servidor
conectarDB().then(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Tablas sincronizadas correctamente.');
    
    app.listen(PORT, () => {
      console.log(`Servidor activo en el puerto http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al sincronizar tablas:', error.message);
  }
});