import express from "express";
import upload from "../middleware/uploadMiddlewares.js";
import { uploadResume} from "../controllers/ResumeController.js";
import { protect } from "../middleware/authMiddlewares.js"; 

const router = express.Router();

router.post("/upload", protect, upload.single("resume"), uploadResume);

export default router;
