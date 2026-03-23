import dotenv from "dotenv";
import path from "path";

dotenv.config();

import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
    const { message } = req.body;
  
    const stream = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }],
      stream: true,
    });
  
    res.setHeader("Content-Type", "text/plain");
  
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || "";
      res.write(content);
    }
  
    res.end();
  });

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});