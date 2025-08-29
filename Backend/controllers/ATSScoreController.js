// atsscore controllers.js
import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import ATSScore from "./atsscoremodel.js";
import Resume from "../models/Resume.js"; // your existing resume schema

const model = google("models/gemini-1.5-pro");

const atsSchema = {
  type: "object",
  properties: {
    ats_score: { type: "number" },
    checks: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          status: { type: "string", enum: ["pass", "fail", "partial"] },
          message: { type: "string" },
          recommendation: { type: "string" },
        },
        required: ["name", "status", "message"],
      },
    },
  },
  required: ["ats_score", "checks"],
};

export const analyzeATS = async (req, res) => {
  try {
    const { resumeId, jobDescription } = req.body;

    const resume = await Resume.findById(resumeId);
    if (!resume) return res.status(404).json({ error: "Resume not found" });

    const result = await generateObject({
      model,
      schema: atsSchema,
      prompt: `
      You are an ATS analyzer. Compare the resume with the job description.

      Resume:
      ${resume.parsedText} 

      Job Description:
      ${jobDescription}

      Perform checks:
      - ATS Tip: Does it mention job title/company?
      - Contact Information: email, phone, address?
      - Summary section?
      - Section Headings: education, experience?
      - Job Title Match: job titles from JD?
      - Date Formatting: consistent dates?

      Return ats_score (0-100) and array of checks with:
      - name
      - status ("pass", "fail", or "partial")
      - message
      - recommendation
      `,
    });

    const ats = await ATSScore.create({
      resumeId,
      jobDescription,
      score: result.object.ats_score,
      checks: result.object.checks,
    });

    res.json(ats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
