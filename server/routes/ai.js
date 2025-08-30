import express from "express";
import OpenAI from "openai";

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// 📝 Summarize Note
router.post("/summarize", async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: "Content is required" });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Summarize this note in 1–2 sentences." },
        { role: "user", content }
      ]
    });

    res.json({ summary: response.choices[0].message.content.trim() });
  } catch (err) {
    console.error("OpenAI Summarize Error:", err);
    res.status(500).json({ error: "Failed to summarize note" });
  }
});

// 🏷️ Suggest Title
router.post("/suggest-title", async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: "Content is required" });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Suggest a short, clear title for this note." },
        { role: "user", content }
      ]
    });

    res.json({ title: response.choices[0].message.content.trim() });
  } catch (err) {
    console.error("OpenAI Title Suggestion Error:", err);
    res.status(500).json({ error: "Failed to suggest title" });
  }
});

// 📂 Categorize Note
router.post("/categorize", async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: "Content is required" });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Categorize this note into one of: Work, Study, Personal, or Other." },
        { role: "user", content }
      ]
    });

    res.json({ category: response.choices[0].message.content.trim() });
  } catch (err) {
    console.error("OpenAI Categorize Error:", err);
    res.status(500).json({ error: "Failed to categorize note" });
  }
});

export default router;
