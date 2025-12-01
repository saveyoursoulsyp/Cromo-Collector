const express = require("express");
const db = require("../config/db");
const auth = require("../middlewares/auth");

const router = express.Router();

// 📌 Listar todos los cromos con el estado del usuario (si está logueado)
router.get("/", auth, (req, res) => {
  const usuarioId = req.usuario.id;

  const query = `
    SELECT c.id, c.jugador, c.equipo, c.numero,
           col.estado
    FROM cromos c
    LEFT JOIN coleccion col 
      ON col.cromo_id = c.id AND col.usuario_id = ?
    ORDER BY c.equipo, c.numero
  `;

  db.query(query, [usuarioId], (err, results) => {
    if (err) return res.status(500).json({ msg: "Error al obtener cromos" });
    res.json(results);
  });
});

// 📌 Añadir un cromo (solo logueado)
router.post("/", auth, (req, res) => {
  const { jugador, equipo, numero } = req.body;

  if (!jugador || !numero) {
    return res.status(400).json({ msg: "Faltan datos" });
  }

  db.query(
    "INSERT INTO cromos (jugador, equipo, numero) VALUES (?, ?, ?)",
    [jugador, equipo, numero],
    (err, result) => {
      if (err) return res.status(500).json({ msg: "Error al insertar cromo" });
      res.json({ msg: "✅ Cromo añadido correctamente", id: result.insertId });
    }
  );
});

// 📌 Guardar un cromo en la colección del usuario
router.post("/coleccion", auth, (req, res) => {
  const { cromoId, estado } = req.body; // estado = "tengo" | "repetido"
  const usuarioId = req.usuario.id;

  if (!cromoId) {
    return res.status(400).json({ msg: "Faltan datos" });
  }

  db.query(
    `INSERT INTO coleccion (usuario_id, cromo_id, estado) 
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE estado = ?`,
    [usuarioId, cromoId, estado || "tengo", estado || "tengo"],
    (err) => {
      if (err) return res.status(500).json({ msg: "Error al guardar cromo" });
      res.json({ msg: "✅ Cromo guardado correctamente" });
    }
  );
});

// 📌 Eliminar un cromo de la colección del usuario
router.delete("/coleccion/:cromoId", auth, (req, res) => {
  const usuarioId = req.usuario.id;
  const { cromoId } = req.params;

  db.query(
    "DELETE FROM coleccion WHERE usuario_id = ? AND cromo_id = ?",
    [usuarioId, cromoId],
    (err) => {
      if (err) return res.status(500).json({ msg: "Error al eliminar cromo" });
      res.json({ msg: "❌ Cromo eliminado de tu colección" });
    }
  );
});

module.exports = router;
