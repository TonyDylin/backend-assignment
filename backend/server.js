require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

// Debug logs
console.log(">>> server.js starting - NODE_VERSION:", process.version);

// ENV checks
console.log(">>> Checking env:");
console.log("PORT =", process.env.PORT);
console.log(
  "MONGO_URI (first 80 chars) =",
  process.env.MONGO_URI
    ? process.env.MONGO_URI.slice(0, 80) +
        (process.env.MONGO_URI.length > 80 ? "..." : "")
    : "undefined"
);
console.log("JWT_SECRET set? ", !!process.env.JWT_SECRET);

// EXPRESS APP
const app = express();
app.use(express.json());
app.use(cors());

// ROUTES
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/expenses", expenseRoutes);

// ⭐ HEALTH CHECK ROUTE (this is the missing part)
app.get("/api/v1/health", (req, res) => {
  return res.json({ status: "ok", time: new Date().toISOString() });
});

// START SERVER
const start = async () => {
  try {
    console.log(">>> Connecting to MongoDB...");
    await connectDB();

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Failed to start server:", err?.message || err);
    process.exit(1);
  }
};

start();
