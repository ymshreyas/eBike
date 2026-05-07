require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { z } = require("zod");

const { openDb } = require("./db");
const { signAccessToken, authMiddleware } = require("./auth");

const PORT = Number(process.env.PORT || 4000);
const DATABASE_PATH = process.env.DATABASE_PATH || "./data/app.db";
const JWT_SECRET = process.env.JWT_SECRET || "";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";

if (!JWT_SECRET) {
  // Fail fast so we don't accidentally run with weak auth.
  // eslint-disable-next-line no-console
  console.error("Missing env JWT_SECRET");
  process.exit(1);
}

const db = openDb(DATABASE_PATH);

const app = express();
app.use(express.json({ limit: "200kb" }));
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (!ALLOWED_ORIGIN) return cb(null, true);
      return cb(null, origin === ALLOWED_ORIGIN);
    },
    credentials: true,
  })
);

app.get("/health", (_req, res) => res.json({ ok: true }));

const registerSchema = z.object({
  username: z.string().trim().min(3).max(30),
  email: z.string().email().max(254),
  password: z.string().min(8).max(200),
  riderName: z.string().trim().min(1).max(80),
  wheelSize: z.string().trim().min(1).max(20),
  contactNumber: z.string().trim().min(1).max(30),
  warrantyStatus: z.string().trim().min(1).max(40).optional().default("Active"),
  deviceType: z.enum(["Standard", "Pro"]).optional().default("Standard"),
});

app.post("/auth/register", (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "bad_request" });

  const {
    username,
    email,
    password,
    riderName,
    wheelSize,
    contactNumber,
    warrantyStatus,
    deviceType,
  } = parsed.data;

  const existingUsername = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username);
  if (existingUsername) return res.status(409).json({ error: "username_in_use" });

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) return res.status(409).json({ error: "email_in_use" });

  const password_hash = bcrypt.hashSync(password, 12);
  const tx = db.transaction(() => {
    const info = db
      .prepare("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)")
      .run(username, email, password_hash);

    db.prepare(
      `
      INSERT INTO profiles (user_id, riderName, wheelSize, contactNumber, warrantyStatus, deviceType, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    `
    ).run(
      info.lastInsertRowid,
      riderName,
      wheelSize,
      contactNumber,
      warrantyStatus,
      deviceType
    );

    return info;
  });

  const info = tx();

  const token = signAccessToken(
    { userId: info.lastInsertRowid, email, username },
    { secret: JWT_SECRET, expiresIn: JWT_EXPIRES_IN }
  );

  return res.status(201).json({
    token,
    user: { id: info.lastInsertRowid, username, email },
  });
});

const loginSchema = z.object({
  username: z.string().trim().min(3).max(30),
  password: z.string().min(1).max(200),
});

app.post("/auth/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "bad_request" });

  const { username, password } = parsed.data;
  const user = db
    .prepare("SELECT id, username, email, password_hash FROM users WHERE username = ?")
    .get(username);
  if (!user) return res.status(401).json({ error: "invalid_credentials" });

  const ok = bcrypt.compareSync(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: "invalid_credentials" });

  const token = signAccessToken(
    { userId: user.id, email: user.email, username: user.username },
    { secret: JWT_SECRET, expiresIn: JWT_EXPIRES_IN }
  );

  return res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
});

const requireAuth = authMiddleware({ secret: JWT_SECRET });

app.get("/me", requireAuth, (req, res) => {
  return res.json({
    user: { id: req.user.id, username: req.user.username, email: req.user.email },
  });
});

app.get("/me/profile", requireAuth, (req, res) => {
  const profile = db
    .prepare(
      "SELECT riderName, wheelSize, contactNumber, warrantyStatus, deviceType, updated_at FROM profiles WHERE user_id = ?"
    )
    .get(req.user.id);

  return res.json({ profile: profile || null });
});

const profileSchema = z.object({
  riderName: z.string().trim().min(1).max(80),
  wheelSize: z.string().trim().min(1).max(20),
  contactNumber: z.string().trim().min(1).max(30),
  warrantyStatus: z.string().trim().min(1).max(40),
  deviceType: z.enum(["Standard", "Pro"]),
});

app.put("/me/profile", requireAuth, (req, res) => {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "bad_request" });

  const p = parsed.data;
  db.prepare(
    `
    INSERT INTO profiles (user_id, riderName, wheelSize, contactNumber, warrantyStatus, deviceType, updated_at)
    VALUES (@user_id, @riderName, @wheelSize, @contactNumber, @warrantyStatus, @deviceType, datetime('now'))
    ON CONFLICT(user_id) DO UPDATE SET
      riderName=excluded.riderName,
      wheelSize=excluded.wheelSize,
      contactNumber=excluded.contactNumber,
      warrantyStatus=excluded.warrantyStatus,
      deviceType=excluded.deviceType,
      updated_at=datetime('now')
  `
  ).run({ user_id: req.user.id, ...p });

  return res.json({ ok: true });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${PORT}`);
});

