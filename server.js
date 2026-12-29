import 'dotenv/config';

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/auth.js";
import { ensureAdmin } from "./config/admin.js";
import { updateTexts } from "./config/updateTexts.js";
import projectRoutes from "./routes/projects.js";
import cardRoutes from "./routes/cards.js";
import pageRoutes from "./routes/pages.js";

const app = express();
const PORT = process.env.PORT || 5005;

app.use(morgan('dev'));
app.use(express.json()); // Middleware to parse JSON

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:4174/",
      "https://portfolio-2025-wyed.onrender.com",
      "https://juliamaribernaus.netlify.app",
      "https://juliamaribernaus.com"
    ],
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/cards", cardRoutes);
app.use("/api/pages", pageRoutes);


// Connect to MongoDB Atlas
mongoose
  .connect(
    process.env.MONGO_URI,
    // MONGO_DB is optional: without it, the database named in MONGO_URI is used
    process.env.MONGO_DB ? { dbName: process.env.MONGO_DB } : {}
  )
  .then((x) => {
    const dbName = x.connections[0].name;
    console.log(`✅ Connected to MongoDB Atlas: ${dbName}`)
    return ensureAdmin().catch((error) =>
      console.error("❌ Could not set up the admin account:", error.message)
    ).then(updateTexts).catch((error) =>
      console.error("❌ Could not update the texts:", error.message)
    );
  })
  .catch((error) => console.error("❌ MongoDB connection error:", error));


  // Welcome route
app.get("/", (req, res) => {
  res.send("Hello from the backend! Go to /api/projects or /api/pages");
});


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});



