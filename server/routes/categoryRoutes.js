import express from "express";
import pool from "../db.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

/* GET ALL */
router.get("/", auth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id,name FROM categories ORDER BY name"
  );
  res.json(rows);
});

/* CREATE (ADMIN) */
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "admin")
    return res.sendStatus(403);

  const { name } = req.body;

  await pool.query(
    "INSERT INTO categories (name) VALUES (?)",
    [name]
  );

  res.json({ message: "Category added" });
});

export default router;
