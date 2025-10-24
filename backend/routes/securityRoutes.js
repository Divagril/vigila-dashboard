import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// Configurar __dirname en entorno ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta al JSON
const dataPath = path.join(__dirname, "../data/securityData.json");

// Cargar datos JSON
const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// Endpoint principal
router.get("/", (req, res) => {
  res.json(data);
});

export default router;

