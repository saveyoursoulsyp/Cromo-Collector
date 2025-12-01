const express = require("express");
const dotenv = require("dotenv");


dotenv.config();

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

// Importar rutas
const usuariosRoutes = require("./routes/usuarios");
app.use("/api/usuarios", usuariosRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Bienvenido a la colección de cromos 🚀");
});

const cromosRoutes = require("./routes/cromos");
app.use("/api/cromos", cromosRoutes);

const coleccionRoutes = require("./routes/coleccion");
app.use("/api/coleccion", coleccionRoutes);




app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
