import bcrypt from "bcrypt";
import pool from "./db.js";

const migrate = async () => {

  const [users] = await pool.query(
    "SELECT id, password_hash FROM users"
  );

  for (const user of users) {

    if (!user.password_hash) continue;

    // Skip already-hashed rows
    if (user.password_hash.startsWith("$2b$")) {
      console.log("⏭️ Already hashed:", user.id);
      continue;
    }

    const hash = await bcrypt.hash(user.password_hash, 12);

    await pool.query(
      "UPDATE users SET password_hash=? WHERE id=?",
      [hash, user.id]
    );

    console.log("✅ Hashed user", user.id);
  }

  console.log("🎯 Migration complete");
  process.exit();
};

migrate();
