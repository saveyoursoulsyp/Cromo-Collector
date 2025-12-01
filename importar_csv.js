const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const db = require("./config/db"); // conexión con dotenv.config()

const CSV_PATH = path.join(__dirname, "data", "jugadores.csv");

if (!fs.existsSync(CSV_PATH)) {
  console.error("❌ No existe el CSV en:", CSV_PATH);
  process.exit(1);
}

let leidas = 0;
let inserts = [];

fs.createReadStream(CSV_PATH)
  .pipe(csv({ mapHeaders: ({ header }) => header.trim() }))
  .on("headers", (headers) => {
    console.log("👀 Cabeceras detectadas:", headers);
  })
  .on("data", (row) => {
    leidas++;

    const jugador = (row.jugador || "").trim();
    const equipo = (row.equipo || "").trim();
    const numero = parseInt((row.numero || "").trim(), 10);

    if (!jugador || !equipo || Number.isNaN(numero)) {
      console.warn("⚠️ Fila inválida:", row);
      return;
    }

    // Insertar o actualizar si ya existe el mismo equipo+numero
    inserts.push(
      new Promise((resolve, reject) => {
        db.query(
          "INSERT INTO cromos (jugador, equipo, numero) VALUES (?, ?, ?) " +
          "ON DUPLICATE KEY UPDATE jugador = VALUES(jugador)",
          [jugador, equipo, numero],
          (err) => {
            if (err) return reject(err);
            resolve();
          }
        );
      })
    );
  })
  .on("end", async () => {
    try {
      await Promise.all(inserts);
      console.log(`✅ Fin. Leídas: ${leidas}, insertadas/actualizadas: ${inserts.length}`);
    } catch (err) {
      console.error("❌ Error al insertar:", err);
    } finally {
      db.end();
    }
  })
  .on("error", (err) => {
    console.error("❌ Error leyendo el CSV:", err);
  });
