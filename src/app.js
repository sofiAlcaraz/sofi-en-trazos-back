import express from "express";
import cors from "cors";
import { itemsRoutes } from "./routes/itemsRoutes.js";
export const app = express();

const allowedOrigins = ["http://localhost:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      callback(new Error("Origen no permitido por CORS"));
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Backend en Render activo" });
});

// Rutas
app.use("/api/items", itemsRoutes);
