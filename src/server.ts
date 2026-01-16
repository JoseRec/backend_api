import express from "express";
import router from "./router";
import morgan from "morgan";
import db from "./config/db";
import colors from "colors";
import cors, { CorsOptions } from "cors";

// Conectar a la base de datos:
async function connectDB() {
  try {
    await db.authenticate(); // Intenta conectarse a la BD
    db.sync(); // Sincroniza los modelos con la base de datos
    console.log(colors.magenta("Conexión exitosa"));
  } catch (error) {
    // console.log(error);
    console.log(colors.bgRed.white("Error al conectar a la Base de Datos"));
  }
}

connectDB();
//Este objeto representa el servidor principal.
const server = express(); //escucha peticiones HTTP

//Permitir conexiones

const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    if (!origin) {
      return callback(null, true);
    }
    if (origin === process.env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error("Error de cors"));
    }
  },
};

server.use(cors(corsOptions));

//Leer datos de formularios
server.use(express.json());

/**
 Middleware:
 '/api/productos' es el prefijo de ruta
 router es un middleware que maneja las rutas de productos
 Cualquier petición que empiece con /api/productos
 será enviada al router
 */

server.use(morgan("dev"));
server.use("/api/productos", router);

export default server;
