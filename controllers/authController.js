const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Lógica de Registro
const registrarUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    const existeUsuario = await Usuario.findOne({ where: { email } });
    if (existeUsuario) return res.status(400).json({ msg: 'El correo ya está registrado.' });

    const salt = await bcrypt.genSalt(10);
    const passwordEncriptado = await bcrypt.hash(password, salt);

    const nuevoUsuario = await Usuario.create({ nombre, email, password: passwordEncriptado, rol });
    res.status(201).json({ msg: 'Usuario registrado con éxito 🎉', usuario: { id: nuevoUsuario.id, nombre, email, rol } });
  } catch (error) {
    res.status(500).json({ msg: 'Hubo un error en el servidor.' });
  }
};

//Iniciar Sesión (Login)
const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Verificar si el usuario existe
    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) {
      return res.status(400).json({ msg: 'Credenciales incorrectas (Email no encontrado).' });
    }

    // Verificar si la contraseña coincide
    const passwordCorrecto = await bcrypt.compare(password, usuario.password);
    if (!passwordCorrecto) {
      return res.status(400).json({ msg: 'Credenciales incorrectas (Contraseña válida).' });
    }

    // Si todo está bien, generar el Token JWT
    const payload = { usuarioId: usuario.id, rol: usuario.rol };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({
      msg: '¡Inicio de sesión exitoso! 🔓',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    });

  } catch (error) {
    // Cambiamos esto para que Thunder Client nos muestre el texto del error real
    res.status(500).json({ msg: 'Hubo un error en el servidor.', error: error.message });
}
};

module.exports = { registrarUsuario, loginUsuario };