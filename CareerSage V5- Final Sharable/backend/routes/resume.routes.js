import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

router.post("/extract-skills", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "No text provided" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });
    const prompt = `
Extract ALL explicitly mentioned professional skills from the resume text below.

Include:
- Programming languages
- Frameworks
- Libraries
- Databases
- Cloud platforms
- Tools
- Technologies
- Methodologies explicitly named

Rules:
- Do NOT guess
- Do NOT infer missing skills
- Do NOT omit clearly stated skills
- Remove duplicates
- Use clean names (React instead of reactjs if obvious)

Return ONLY a plain JSON array.

Example:
["React", "Node.js", "MongoDB", "AWS", "Git"]

Resume Text:
${text}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = response.text();

    // Try to safely parse JSON
    const cleanedText = rawText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let skills = [];

    try {
      skills = JSON.parse(cleanedText);
    } catch (e) {
      console.error("Parsing error:", rawText);
    }

    res.json({ skills });
  } catch (err) {
    console.error("Extract skills error:", err);
    res.status(500).json({ error: "Failed to extract skills" });
  }
});

export default router;
