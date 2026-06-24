const express = require('express');
const router = express.Router();
const Vehiculo = require('../models/Vehiculo');
const protegerRuta = require('../middlewares/authMiddleware');

//Crear un vehículo
router.post('/', protegerRuta, async (req, res) => {
  try {
    const { marca, placas } = req.body;
    const nuevoVehiculo = await Vehiculo.create({ marca, placas });
    res.status(201).json({ msg: 'Vehículo registrado con éxito', nuevoVehiculo });
  } catch (error) {
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

//Obtener todos los vehículos
router.get('/', protegerRuta, async (req, res) => {
  try {
    const vehiculos = await Vehiculo.findAll();
    res.json(vehiculos);
  } catch (error) {
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

//Actualizar un vehículo por ID
router.put('/:id', protegerRuta, async (req, res) => {
  try {
    const { marca, placas } = req.body;
    const vehiculo = await Vehiculo.findByPk(req.params.id);
    
    if (!vehiculo) return res.status(404).json({ msg: 'Vehículo no encontrado' });

    vehiculo.marca = marca || vehiculo.marca;
    vehiculo.places = placas || vehiculo.placas;
    await vehiculo.save();

    res.json({ msg: 'Vehículo actualizado', vehiculo });
  } catch (error) {
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

//Borrar un vehículo por ID
router.delete('/:id', protegerRuta, async (req, res) => {
  try {
    const vehiculo = await Vehiculo.findByPk(req.params.id);
    if (!vehiculo) return res.status(404).json({ msg: 'Vehículo no encontrado' });

    await vehiculo.destroy();
    res.json({ msg: 'Vehículo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

module.exports = router;