const jwt = require("jsonwebtoken");

function signAccessToken({ userId, email, username }, { secret, expiresIn }) {
  return jwt.sign({ sub: String(userId), email, username }, secret, { expiresIn });
}

function authMiddleware({ secret }) {
  return function (req, res, next) {
    const hdr = req.headers.authorization || "";
    const [type, token] = hdr.split(" ");
    if (type !== "Bearer" || !token) {
      return res.status(401).json({ error: "missing_auth" });
    }

    try {
      const payload = jwt.verify(token, secret);
      req.user = {
        id: Number(payload.sub),
        email: payload.email ?? null,
        username: payload.username ?? null,
      };
      return next();
    } catch {
      return res.status(401).json({ error: "invalid_auth" });
    }
  };
}

module.exports = { signAccessToken, authMiddleware };
