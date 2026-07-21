const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const logRoutes = require("./routes/logRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://audit-log-dashboard-five.vercel.app",
    ],
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/logs", logRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Audit Log API is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});