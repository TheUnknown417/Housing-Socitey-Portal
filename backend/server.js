import express from "express";
import http from "http";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { Server } from "socket.io";
import connectDB from "./config/db.js";


import authRoutes from "./routes/auth.routes.js";
import testRoutes from "./routes/test.routes.js";
import residentsRoutes from "./routes/residents.routes.js";
import announcementsRoutes from "./routes/announcements.routes.js";
import complaintsRoutes from "./routes/complaints.routes.js";
import billRoutes from './routes/billRoutes.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app & server
const app = express();
const server = http.createServer(app);

// Socket server
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  },
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/test", testRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/residents", residentsRoutes);
app.use("/api/announcements", announcementsRoutes);
app.use("/api/complaints", complaintsRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Society Management System API is running" });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));


app.use('/api/bills', billRoutes);

