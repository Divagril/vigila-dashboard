//backend/server.js
import express from "express";
import cors from "cors";
import securityRoutes from "./routes/securityRoutes.js";
import performanceRoutes from "./routes/performanceRoutes.js";
import storageRoutes from "./routes/storageRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/security", securityRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/storage", storageRoutes);

const PORT = 4000;
app.listen(PORT, () => console.log(`✅ Backend corriendo en http://localhost:${PORT}`));
