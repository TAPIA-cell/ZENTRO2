import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import "./database.js";

// IMPORTS
import productosRoutes from "./routes/productos.js";
import blogsRoutes from "./routes/blogs.js";
import authRoutes from "./routes/auth.js";
import usuariosRoutes from "./routes/usuarios.js";
import carritoRoutes from "./routes/carrito.js";
import ventasRoutes from "./routes/ventas.js";

// NECESARIO PARA __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 🚀 PUERTO CONFIGURABLE PARA DEPLOY
const PUERTO = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// =======================================================================
// 🔥 SERVIR IMÁGENES DE /public/img (IMPORTANTE)
// =======================================================================
// Si estás en backend/, esto apunta a:  ../public/img
app.use("/img", express.static(path.join(__dirname, "../public/img")));


// =======================================================================
// 🔥 RUTAS DE LA API
// =======================================================================
app.use("/api/ventas", ventasRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/blogs", blogsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/carrito", carritoRoutes);

// TEST
app.get("/", (req, res) => {
  res.send("API Zentro funcionando ✅");
});

// Servidor
app.listen(PUERTO, () => {
  console.log(`🚀 Servidor Zentro Backend escuchando en puerto ${PUERTO}`);
  console.log("📂 Imágenes servidas desde:", path.join(__dirname, "../public/img"));
});
