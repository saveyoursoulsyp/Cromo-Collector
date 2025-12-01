const express = require("express");
const db = require("../config/db");
const auth = require("../middlewares/auth");

const router = express.Router();

// 📌 Obtener la colección del usuario logueado (con datos del cromo)
router.get("/", auth, (req, res) => {
  const usuarioId = req.usuario.id;

  const sql = `
    SELECT c.id, c.jugador, c.equipo, c.numero, col.estado
    FROM coleccion col
    JOIN cromos c ON col.cromo_id = c.id
    WHERE col.usuario_id = ?
  `;

  db.query(sql, [usuarioId], (err, results) => {
    if (err) return res.status(500).json({ msg: "Error al obtener colección" });
    res.json(results);
  });
});

// 📌 Añadir un cromo a la colección (por defecto estado = "tengo")
router.post("/:cromoId", auth, (req, res) => {
  const usuarioId = req.usuario.id;
  const cromoId = req.params.cromoId;

  db.query(
    "INSERT IGNORE INTO coleccion (usuario_id, cromo_id, estado) VALUES (?, ?, 'tengo')",
    [usuarioId, cromoId],
    (err) => {
      if (err) return res.status(500).json({ msg: "Error al añadir cromo" });
      res.json({ msg: "✅ Cromo añadido a tu colección" });
    }
  );
});

// 📌 Cambiar el estado de un cromo (tengo, repetido, faltante)
router.put("/:cromoId/estado", auth, (req, res) => {
  const usuarioId = req.usuario.id;
  const { cromoId } = req.params;
  const { estado } = req.body;

  if (!["tengo", "repetido", "faltante"].includes(estado)) {
    return res.status(400).json({ msg: "Estado inválido" });
  }

  db.query(
    "UPDATE coleccion SET estado = ? WHERE usuario_id = ? AND cromo_id = ?",
    [estado, usuarioId, cromoId],
    (err, result) => {
      if (err) return res.status(500).json({ msg: "Error al actualizar estado" });
      if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Cromo no encontrado en colección" });
      }
      res.json({ msg: "✅ Estado actualizado correctamente" });
    }
  );
});

// 📌 Quitar un cromo de la colección
router.delete("/:cromoId", auth, (req, res) => {
  const usuarioId = req.usuario.id;
  const cromoId = req.params.cromoId;

  db.query(
    "DELETE FROM coleccion WHERE usuario_id = ? AND cromo_id = ?",
    [usuarioId, cromoId],
    (err) => {
      if (err) return res.status(500).json({ msg: "Error al quitar cromo" });
      res.json({ msg: "❌ Cromo eliminado de tu colección" });
    }
  );
});

module.exports = router;
