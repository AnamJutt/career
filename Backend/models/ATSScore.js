// atsscoremodel.js
import mongoose from "mongoose";

const CheckSchema = new mongoose.Schema(
  {
    name: String,
    status: { type: String, enum: ["pass", "fail", "partial"] },
    message: String,
    recommendation: String,
  },
  { _id: false }
);

const ATSScoreSchema = new mongoose.Schema(
  {
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume" }, // link to your existing Resume model
    jobDescription: String,
    score: Number,
    checks: [CheckSchema],
    analyzedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("ATSScore", ATSScoreSchema);
