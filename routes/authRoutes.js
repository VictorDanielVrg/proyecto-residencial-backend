const express = require('express');
const router = express.Router();
const { registrarUsuario, loginUsuario } = require('../controllers/authController');
const Usuario = require('../models/Usuario'); 

// Ruta para registrarse
router.post('/register', registrarUsuario);

// Iniciar sesión
router.post('/login', loginUsuario);

// Eliminar usuario de la tabla usuarios
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Buscar si el usuario existe en la tabla de Usuarios
    const usuario = await Usuario.findByPk(id);
    if (!usuario) {
      return res.status(404).json({ msg: 'Usuario no encontrado' });
    }

    // 2. Si existe, lo borramos de la base de datos
    await usuario.destroy();

    res.json({ msg: 'Usuario eliminado correctamente' });
  } catch (error) {
    console.error('🚨 Error en DELETE /api/auth:', error);
    res.status(500).json({ msg: 'Error en el servidor al eliminar usuario' });
  }
});

module.exports = router;