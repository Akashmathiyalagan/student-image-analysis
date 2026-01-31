import express from "express";
import multer from "multer";
import fs from "fs";
import pool from "../db.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ---------- MULTER ---------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = `uploads/student_${req.user.id}`;
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ---------- UPLOAD ---------- */
router.post("/upload", auth, upload.single("image"), async (req, res) => {
  const { category } = req.body;
  if (!category)
    return res.status(400).json({ message: "Category required" });

  const id = Date.now();

  await pool.query(
    `INSERT INTO images
     (id, student_id, category, path, status)
     VALUES (?,?,?,?,?)`,
    [id, req.user.id, category, req.file.path, "pending"]
  );

  res.json({ message: "Uploaded" });
});

/* ---------- STUDENT VIEW ---------- */
router.get("/student", auth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM images WHERE student_id=? ORDER BY created_at DESC",
    [req.user.id]
  );
  res.json(rows);
});

/* ---------- ADMIN VIEW ---------- */
router.get("/admin", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.sendStatus(403);

  const [rows] = await pool.query(`
    SELECT images.*, users.email
    FROM images
    JOIN users ON users.id = images.student_id
    ORDER BY created_at DESC
  `);

  res.json(rows);
});

/* ---------- APPROVE ---------- */
router.post("/approve/:id", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.sendStatus(403);

  await pool.query(
    "UPDATE images SET status='approved', reject_reason=NULL WHERE id=?",
    [req.params.id]
  );

  res.json({ message: "Approved" });
});

/* ---------- REJECT ---------- */
router.post("/reject/:id", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.sendStatus(403);

  const { reason } = req.body;

  await pool.query(
    "UPDATE images SET status='rejected', reject_reason=? WHERE id=?",
    [reason || "Rejected", req.params.id]
  );

  res.json({ message: "Rejected" });
});

export default router;
