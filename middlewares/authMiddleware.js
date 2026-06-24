const jwt = require('jsonwebtoken');

const protegerRuta = (req, res, next) => {
  // Obtener el token del Header llamado 'Authorization'
  const tokenHeader = req.header('Authorization');

  // Verificar si no viene ningún token
  if (!tokenHeader) {
    return res.status(401).json({ msg: 'Acceso denegado. No se proporcionó un token.' });
  }

  try {
    const token = tokenHeader.startsWith('Bearer ') ? tokenHeader.split(' ')[1] : tokenHeader;
    
    // Verificar y descifrar el token usando la palabra secreta del .env
    const cifrado = jwt.verify(token, process.env.JWT_SECRET);
    
    // Inyectar los datos del usuario en la petición (req) para usarlo después
    req.usuario = cifrado;
    
    //el controlador
    next();
  } catch (error) {
    res.status(401).json({ msg: 'Token no válido o expirado.' });
  }
};

module.exports = protegerRuta;