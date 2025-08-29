import Resume from "../models/Resume.js";
import fs from "fs";


// @desc    Upload resume and save metadata to DB
// @route   POST /api/resumes/upload
// @access  Private (requires authentication)
export const uploadResume = async (req, res) => {
  try {
    // If no file is uploaded
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Create resume document
    const resume = new Resume({
      user: req.user._id, // assuming auth middleware sets req.user
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size
    });

    // Save to MongoDB
    await resume.save();

    res.status(201).json({
      message: "Resume uploaded successfully",
      resume
    });

  } catch (error) {
    res.status(500).json({ message: "Server error while uploading resume" , error: error.message});
  }
};

