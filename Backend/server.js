import express from 'express';
import cors from 'cors';
import "dotenv/config";
import { connectDB } from './config/db.js';
import userRouters from './routes/userRouters.js';
import resumeRoutes from './routes/resumeRoutes.js';
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";


const app = express();
const PORT= 4000;

app.use(cors());

// Connect Database
connectDB();
//middleware
app.use(express.json());

app.use("/api/auth", userRouters);
app.use("/api/resume", resumeRoutes);


app.get('/', (req, res) => {
  res.send("API working");
});

// Create uploads folder if missing
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log("Uploads folder created.");
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});