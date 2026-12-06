const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5177,https://libratrack-sc.vercel.app")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origin blocked by CORS allowlist"));
  },
  credentials: true
};
