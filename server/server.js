import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config({ path: "./.env" });

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 TEST ROUTE (optional)
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 🤖 CHAT ROUTE
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // 🔍 DEBUG: check if key is loaded
    console.log("KEY VALUE:", process.env.OPENROUTER_KEY);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "PathForge AI"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a helpful AI tutor for students." },
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();

    console.log("API RESPONSE:", data); // 🔥 debug

    const reply =
      data?.choices?.[0]?.message?.content || "AI failed 😢";

    res.json({ reply });

  } catch (error) {
    console.error("SERVER ERROR:", error);
    res.json({ reply: "AI failed 😢" });
  }
});
app.post("/roadmap", async (req, res) => {
  try {
    const { skill } = req.body;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert career planner."
          },
          {
            role: "user",
            content: `Create a clean roadmap to learn ${skill}.
            
Include:
1. Weekly plan
2. Tools
3. Projects
4. Timeline`
          }
        ]
      })
    });

    const data = await response.json();

    const roadmap =
      data?.choices?.[0]?.message?.content || "Failed to generate roadmap";

    res.json({ roadmap });

  } catch (error) {
    console.error(error);
    res.json({ roadmap: "Error generating roadmap 😢" });
  }
});

// 🚀 START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000 🚀");
});