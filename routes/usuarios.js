const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const auth = require("../middlewares/auth");

const router = express.Router();

//
// 🟢 Registro
//
router.post("/registro", (req, res) => {
  const { nombre, email, password, comunidad } = req.body;
  if (!nombre || !email || !password || !comunidad) {
    return res.status(400).json({ msg: "Faltan datos" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO usuarios (nombre, email, password, comunidad) VALUES (?, ?, ?, ?)",
    [nombre, email, hashedPassword, comunidad],
    (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ msg: "El email ya está registrado" });
        }
        return res.status(500).json({ msg: "Error al registrar", err });
      }
      res.json({ msg: "✅ Usuario registrado correctamente" });
    }
  );
});
//
// 🔵 Login
//
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: "Faltan datos" });

  db.query("SELECT * FROM usuarios WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ msg: "Error en el servidor" });
    if (results.length === 0) return res.status(400).json({ msg: "Usuario no encontrado" });

    const usuario = results[0];
    const passwordValida = bcrypt.compareSync(password, usuario.password);
    if (!passwordValida) return res.status(401).json({ msg: "Contraseña incorrecta" });

    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ msg: "✅ Login exitoso", token });
  });
});

//
// 🔍 Buscar usuarios por nombre o email
//
router.get("/buscar", auth, (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ msg: "Debes proporcionar un término de búsqueda" });
  }

  db.query(
    "SELECT id, nombre, email FROM usuarios WHERE nombre LIKE ? OR email LIKE ? LIMIT 20",
    [`%${q}%`, `%${q}%`],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Error al buscar usuarios" });
      res.json(results);
    }
  );
});

//
// 📌 Perfil público de un usuario
//
router.get("/publico/:id", (req, res) => {
  const usuarioId = req.params.id;

  db.query("SELECT id, nombre, email FROM usuarios WHERE id = ?", [usuarioId], (err, resultUser) => {
    if (err) return res.status(500).json({ msg: "Error al obtener usuario" });
    if (resultUser.length === 0) return res.status(404).json({ msg: "Usuario no encontrado" });

    const usuario = resultUser[0];
    const stats = {};

    const queryTotales = `SELECT COUNT(*) AS total FROM coleccion WHERE usuario_id = ?;`;
    const queryEquipo = `
      SELECT cromos.equipo, COUNT(*) AS cantidad
      FROM coleccion
      INNER JOIN cromos ON coleccion.cromo_id = cromos.id
      WHERE usuario_id = ?
      GROUP BY cromos.equipo
      ORDER BY cantidad DESC
      LIMIT 1;
    `;

    db.query(queryTotales, [usuarioId], (err, result1) => {
      if (err) return res.status(500).json({ msg: "Error al obtener estadísticas" });
      stats.total = result1[0].total;

      db.query(queryEquipo, [usuarioId], (err, result2) => {
        if (err) return res.status(500).json({ msg: "Error al obtener equipo favorito" });
        stats.equipoFavorito = result2.length > 0 ? result2[0].equipo : "Ninguno";
        stats.cantidadEquipoFavorito = result2.length > 0 ? result2[0].cantidad : 0;

        const queryCromos = `
          SELECT c.id, c.jugador, c.equipo, c.numero, col.estado
          FROM coleccion col
          JOIN cromos c ON col.cromo_id = c.id
          WHERE col.usuario_id = ?;
        `;

        db.query(queryCromos, [usuarioId], (err, cromos) => {
          if (err) return res.status(500).json({ msg: "Error al obtener cromos" });

          res.json({ usuario, estadisticas: stats, cromos });
        });
      });
    });
  });
});

//
// 🔒 Perfil privado con estadísticas (usuario logueado)
//
router.get("/perfil", auth, (req, res) => {
  const usuarioId = req.usuario.id;
  const stats = {};

  const queryTotales = `SELECT COUNT(*) AS totalCromos FROM coleccion WHERE usuario_id = ?;`;
  const queryEquipo = `
    SELECT cromos.equipo, COUNT(*) AS cantidad
    FROM coleccion
    INNER JOIN cromos ON coleccion.cromo_id = cromos.id
    WHERE usuario_id = ?
    GROUP BY cromos.equipo
    ORDER BY cantidad DESC
    LIMIT 1;
  `;
  const queryDuplicados = `SELECT COUNT(*) AS duplicados FROM coleccion WHERE usuario_id = ? AND estado = 'repetido';`;
  const queryFaltantes = `
    SELECT COUNT(*) AS faltantes
    FROM cromos
    WHERE id NOT IN (SELECT cromo_id FROM coleccion WHERE usuario_id = ?);
  `;

  db.query(queryTotales, [usuarioId], (err, result1) => {
    if (err) return res.status(500).json({ msg: "Error al obtener estadísticas" });
    stats.totalCromos = result1[0].totalCromos;

    db.query(queryEquipo, [usuarioId], (err, result2) => {
      if (err) return res.status(500).json({ msg: "Error al obtener estadísticas" });
      stats.equipoTop = result2.length > 0 ? result2[0] : null;

      db.query(queryDuplicados, [usuarioId], (err, result3) => {
        if (err) return res.status(500).json({ msg: "Error al obtener duplicados" });
        stats.duplicados = result3[0].duplicados;

        db.query(queryFaltantes, [usuarioId], (err, result4) => {
          if (err) return res.status(500).json({ msg: "Error al obtener faltantes" });
          stats.faltantes = result4[0].faltantes;

          res.json({ estadisticas: stats });
        });
      });
    });
  });
});

//
// 📌 Obtener todos los usuarios
//
router.get("/todos", auth, (req, res) => {
db.query("SELECT id, nombre, email, comunidad FROM usuarios", (err, results) => {    if (err) return res.status(500).json({ msg: "Error al obtener usuarios" });
    res.json(results);
  });
});

//
// 📩 Mensajes con conversaciones
//
router.post("/mensaje", auth, (req, res) => {
  const remitenteId = req.usuario.id;
  const { destinatarioId, conversacionId, contenido } = req.body;

  if (!contenido) return res.status(400).json({ msg: "Faltan datos" });

  // 🅰️ Camino A: ya tengo conversacionId (lo que envía tu Conversacion.jsx)
  if (conversacionId) {
    // Verifico que el usuario forma parte de esa conversación
    db.query(
      "SELECT id FROM conversaciones WHERE id = ? AND (usuario1_id = ? OR usuario2_id = ?)",
      [conversacionId, remitenteId, remitenteId],
      (err, conv) => {
        if (err) return res.status(500).json({ msg: "Error al validar conversación" });
        if (conv.length === 0) return res.status(403).json({ msg: "No tienes acceso a esta conversación" });

        // Inserto el mensaje
        db.query(
          "INSERT INTO mensajes (conversacion_id, remitente_id, contenido) VALUES (?, ?, ?)",
          [conversacionId, remitenteId, contenido],
          (err2) => {
            if (err2) return res.status(500).json({ msg: "Error al enviar mensaje" });
            res.json({ msg: "✅ Mensaje enviado correctamente" });
          }
        );
      }
    );
    return;
  }

  // 🅱️ Camino B: no tengo conversacionId → uso destinatarioId (compatibilidad)
  if (!destinatarioId) return res.status(400).json({ msg: "Faltan datos" });

  const queryConv = `
    SELECT id FROM conversaciones
    WHERE (usuario1_id = ? AND usuario2_id = ?) OR (usuario1_id = ? AND usuario2_id = ?)
    LIMIT 1;
  `;

  db.query(queryConv, [remitenteId, destinatarioId, destinatarioId, remitenteId], (err, conv) => {
    if (err) return res.status(500).json({ msg: "Error al buscar conversación" });

    const insertMensaje = (cid) => {
      db.query(
        "INSERT INTO mensajes (conversacion_id, remitente_id, contenido) VALUES (?, ?, ?)",
        [cid, remitenteId, contenido],
        (err2) => {
          if (err2) return res.status(500).json({ msg: "Error al enviar mensaje" });
          res.json({ msg: "✅ Mensaje enviado correctamente" });
        }
      );
    };

    if (conv.length > 0) {
      insertMensaje(conv[0].id);
    } else {
      db.query(
        "INSERT INTO conversaciones (usuario1_id, usuario2_id) VALUES (?, ?)",
        [remitenteId, destinatarioId],
        (err3, result) => {
          if (err3) return res.status(500).json({ msg: "Error al crear conversación" });
          insertMensaje(result.insertId);
        }
      );
    }
  });
});


//
// 📩 Ver buzón (últimas conversaciones)
//
router.get("/buzon", auth, (req, res) => {
  const usuarioId = req.usuario.id;

  const query = `
    SELECT c.id AS conversacion_id,
           u.id AS otro_usuario_id,
           u.nombre AS otro_usuario_nombre,
           u.email AS otro_usuario_email,
           m.contenido AS ultimo_mensaje,
           m.fecha
    FROM conversaciones c
    JOIN usuarios u 
      ON (u.id = c.usuario1_id OR u.id = c.usuario2_id) AND u.id != ?
    LEFT JOIN mensajes m 
      ON m.id = (
        SELECT id FROM mensajes 
        WHERE conversacion_id = c.id 
        ORDER BY fecha DESC LIMIT 1
      )
    WHERE c.usuario1_id = ? OR c.usuario2_id = ?
    ORDER BY m.fecha DESC;
  `;

  db.query(query, [usuarioId, usuarioId, usuarioId], (err, results) => {
    if (err) return res.status(500).json({ msg: "Error al obtener conversaciones" });
    res.json(results);
  });
});

//
// 📩 Obtener mensajes de una conversación
//
router.get("/conversacion/:id", auth, (req, res) => {
  const usuarioId = req.usuario.id;
  const conversacionId = req.params.id;

  db.query(
    "SELECT * FROM conversaciones WHERE id = ? AND (usuario1_id = ? OR usuario2_id = ?)",
    [conversacionId, usuarioId, usuarioId],
    (err, conv) => {
      if (err) return res.status(500).json({ msg: "Error al validar conversación" });
      if (conv.length === 0) return res.status(403).json({ msg: "No tienes acceso a esta conversación" });

      const query = `
        SELECT m.id, m.remitente_id, u.nombre AS remitente_nombre, m.contenido, m.fecha
        FROM mensajes m
        JOIN usuarios u ON m.remitente_id = u.id
        WHERE m.conversacion_id = ?
        ORDER BY m.fecha ASC;
      `;

      db.query(query, [conversacionId], (err2, mensajes) => {
        if (err2) return res.status(500).json({ msg: "Error al obtener mensajes" });
        res.json(mensajes);
      });
    }
  );
});

// 📌 Buscar usuarios que tienen repetido un jugador
router.get("/buscar-repetidos", auth, (req, res) => {
  const { jugador } = req.query;

  if (!jugador) {
    return res.status(400).json({ msg: "Debes proporcionar un nombre de jugador" });
  }

  const query = `
    SELECT DISTINCT u.id, u.nombre, u.email, u.comunidad
    FROM usuarios u
    JOIN coleccion col ON col.usuario_id = u.id
    JOIN cromos c ON c.id = col.cromo_id
    WHERE c.jugador LIKE ? AND col.estado = 'repetido'
  `;

  db.query(query, [`%${jugador}%`], (err, results) => {
    if (err) return res.status(500).json({ msg: "Error al buscar usuarios" });
    res.json(results);
  });
});


module.exports = router;
