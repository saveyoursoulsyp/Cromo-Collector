const jwt = require("jsonwebtoken");

// Middleware de autenticación
function auth(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Formato: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ msg: "Acceso denegado. Token no proporcionado" });
  }

  try {
    const verificado = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = verificado; // guardamos el id del usuario en la request
    next(); // seguimos a la siguiente función
  } catch (err) {
    res.status(403).json({ msg: "Token inválido o expirado" });
  }
}

module.exports = auth;
