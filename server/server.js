import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

dotenv.config();

const app = express();

/* =========================
   GLOBAL MIDDLEWARE
========================= */

app.use(cors());

app.use(express.json({ limit: "10mb" }));

app.use(helmet());

app.use(
  rateLimit({
    windowMs: 60 * 1000, // 1 min
    max: 200
  })
);

/* =========================
   STATIC FILES
========================= */

app.use("/uploads", express.static("uploads"));

/* =========================
   API ROUTES
   (after middleware, before listen)
========================= */

app.use("/api/auth", authRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/categories", categoryRoutes);

/* =========================
   HEALTH CHECK (optional but smart)
========================= */

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

/* =========================
   404 HANDLER
========================= */

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl
  });
});

/* =========================
   START SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
