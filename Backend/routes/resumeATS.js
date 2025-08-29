import express from "express";
const ATSrouter= express.Router()
import dotenv from "dotenv";
import { google } from "@ai-sdk/google";
import { streamText } from "ai";

ATSrouter.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body; 


    const result = await streamText({
      model: google("models/gemini-1.5-flash"), 
      messages,
    });
    res.status(200).json({

    })

 } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});