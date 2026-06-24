const express = require('express');
const router = express.Router();
const Visitante = require('../models/Visitante');
const protegerRuta = require('../middlewares/authMiddleware');

// Crear un visitante
router.post('/', protegerRuta, async (req, res) => {
  try {
    // 1. Agregamos "motivo" que viene de la petición
    const { nombre, motivo, telefono } = req.body;
    
    // 2. Se lo pasamos al modelo de Sequelize para que se guarde en la BD
    const nuevoVisitante = await Visitante.create({ nombre, motivo, telefono });
    
    res.status(201).json({ msg: 'Visitante registrado con éxito', nuevoVisitante });
  } catch (error) {
    // 3. Esto hará que tu terminal te diga exactamente qué falló si hay un error
    console.error('🚨 Error en POST /api/visitantes:', error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

// Obtener todos los visitantes
router.get('/', protegerRuta, async (req, res) => {
  try {
    const visitantes = await Visitante.findAll();
    res.json(visitantes);
  } catch (error) {
    console.error('🚨 Error en GET /api/visitantes:', error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

// Actualizar un visitante por ID
router.put('/:id', protegerRuta, async (req, res) => {
  try {
    // También agregamos "motivo" aquí por si quieres editarlo después
    const { nombre, motivo, telefono } = req.body;
    const visitante = await Visitante.findByPk(req.params.id);
    
    if (!visitante) return res.status(404).json({ msg: 'Visitante no encontrado' });

    visitante.nombre = nombre || visitante.nombre;
    visitante.motivo = motivo || visitante.motivo; // Actualiza el motivo si viene en la petición
    visitante.telefono = telephone || visitante.telefono;
    await visitante.save();

    res.json({ msg: 'Visitante actualizado', visitante });
  } catch (error) {
    console.error('🚨 Error en PUT /api/visitantes:', error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

// Borrar un visitante por ID
router.delete('/:id', protegerRuta, async (req, res) => {
  try {
    const visitante = await Visitante.findByPk(req.params.id);
    if (!visitante) return res.status(404).json({ msg: 'Visitante no encontrado' });

    await visitante.destroy();
    res.json({ msg: 'Visitante eliminado correctamente' });
  } catch (error) {
    console.error('🚨 Error en DELETE /api/visitantes:', error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

module.exports = router;