import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, "../data/performanceData.json");

// Manejar si no existe el archivo JSON
let data = [];
try {
  data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
} catch (err) {
  console.error("Error al cargar performanceData.json:", err.message);
}

// Endpoint principal
router.get("/", (req, res) => {
  res.json(data);
});

export default router;

