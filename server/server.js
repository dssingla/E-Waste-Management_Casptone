require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const morgan = require("morgan");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const pickupRoutes = require("./routes/pickup.routes");
const errorMiddleware = require("./middleware/error.middleware");
const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

connectDB();
app.use(helmet());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({limit: "10mb",}),);
app.use(express.urlencoded({extended: true,limit: "10mb"}));
app.use(cookieParser());


if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "E-Waste API is running.",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api", (req, res) => {
  return res.status(200).json({
    success: true,
    name: "E-Waste Smart Management Platform API",
    version: "1.0.0",
    status: "running",
    endpoints: {
      health: "/api/health",
      authentication: "/api/auth",
      pickups: "/api/pickups",
    },
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/pickups", pickupRoutes);
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "API route not found.",
    path: req.originalUrl,
    method: req.method,
  });
});

app.use(errorMiddleware);

const server = app.listen(PORT, () => {
  console.log("");
  console.log("========================================");
  console.log(" E-WASTE SMART MANAGEMENT PLATFORM");
  console.log("========================================");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Client: ${CLIENT_URL}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log("========================================");
  console.log("");
});


function shutdown(signal) {
  console.log(`\n${signal} received. Shutting down server...`);
  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
}

process.on("SIGTERM", () => {shutdown("SIGTERM");});
process.on("SIGINT", () => {shutdown("SIGINT");});
