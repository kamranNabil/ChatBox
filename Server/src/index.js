import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import messageRoutes from "./routes/messageroutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
}));
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/chatbox")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

app.use("/api/messages", messageRoutes);

app.listen(3001, () => console.log("✅ Server running on port 3001"));
