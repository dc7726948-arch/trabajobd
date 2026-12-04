const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let client;
let database;

async function getDatabase() {
  if (database) return database;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("No se encontró MONGODB_URI. Configura la variable de entorno.");
  }

  if (!client) {
    client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10000
    });
  }

  await client.connect();
  database = client.db("comercial_db");
  return database;
}

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Endpoint de solo lectura: consulta todos los documentos de productos.
app.get("/api/productos", async (_req, res) => {
  try {
    const db = await getDatabase();
    const productos = await db
      .collection("productos")
      .find({})
      .sort({ _id: 1 })
      .toArray();

    res.json({ total: productos.length, productos });
  } catch (error) {
    console.error("Error consultando productos:", error.message);
    res.status(500).json({
      error: "No fue posible consultar los productos.",
      detalle: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ estado: "ok", servicio: "consulta-productos" });
});

module.exports = app;
