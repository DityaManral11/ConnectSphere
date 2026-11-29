import express from "express";
import dotenv from "dotenv";
import chalk from "chalk";
import { createServer } from "http";
import { Server } from "socket.io";

import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import notesRoutes from "./routes/notes.js";
import authenticateToken, { authorizeRoles } from "./middleware/auth.js";
import eventEmitter from "./utils/eventEmitter.js";

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Socket.IO setup
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.use(express.json());

// Serve frontend files
app.use(express.static("public"));

// Authentication Routes
app.use("/api/auth", authRoutes);

// Notes Routes
app.use("/api/notes", notesRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to ConnectSphere API!");
});

// Protected Route
app.get("/api/protected", authenticateToken, (req, res) => {
  res.status(200).json({
    message: "Welcome! You have accessed a protected route.",
    user: req.user,
  });
});

// Admin Only Route (RBAC)
app.get(
  "/api/admin",
  authenticateToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome Admin! You have admin access.",
      user: req.user
    });
  }
);

// Socket.IO connection

// Socket.IO Real-Time Chat with Rooms
io.on("connection", (socket) => {
  console.log(chalk.yellow(`👤 User connected: ${socket.id}`));

  // JOIN GENERAL ROOM
  socket.on("join", (username) => {
    if (typeof username !== "string" || !username.trim()) {
      return;
    }

    socket.username = username.trim();
    socket.join("general");

    console.log(chalk.cyan(`✓ ${socket.username} joined room general`));

    socket.to("general").emit("message", {
      username: "System",
      text: `${socket.username} joined the room`,
    });
  });

  // SEND MESSAGE TO ROOM
  socket.on("chatMessage", (text) => {
    if (
      typeof text !== "string" ||
      !text.trim() ||
      !socket.rooms.has("general")
    ) {
      return;
    }

    const message = {
      username: socket.username || "Anonymous",
      text: text.trim(),
    };

    eventEmitter.emit("messageSent", message);

    io.to("general").emit("message", message);

    console.log(
      chalk.magenta(`💬 [general] ${message.username}: ${message.text}`),
    );
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log(chalk.gray(`✖ User disconnected: ${socket.id}`));
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();
    console.log(chalk.green.bold("✓ MongoDB Connected Successfully!"));

    const PORT = process.env.PORT || 5000;

    httpServer.listen(PORT, () => {
      console.log(
        chalk.blue.bold(`🚀 ConnectSphere server running on port ${PORT}`),
      );
    });
  } catch (error) {
    console.error(chalk.red.bold("✖ Server Error:"), error.message);
  }
};

startServer();
