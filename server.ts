import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

import { resumeData } from "./src/lib/ResumeContext.js";

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  let ai: GoogleGenAI | null = null;
  const requireAi = () => {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is required.");
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  };

  // Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const gAi = requireAi();
      const { message, history, context } = req.body;
      
      const formattedHistory = (history || []).filter((m: any) => m.role !== 'assistant' || m.content).map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));
      // Remove the last message from history if it is the current message sent
      // Wait, ResumeChatbot.tsx appends to local messages but only sends history up to the previous message?
      // ResumeChatbot does: history: messages.map...
      // `messages` includes the system's "Hi! I'm Saurav's AI assistant" as the first message.
      // So we can pass it as history. 
      // ResumeChatbot calls: 
      // body: JSON.stringify({ message: userMessage.content, history: messages.map(m => ({ role: m.role, content: m.content })) })
      // Remember that `messages` does not include `userMessage` because ResumeChatbot sets the state `setMessages` and then does `fetch` with `messages`. `messages` in closure only has old messages. So it's perfect.

      const chat = gAi.chats.create({
        model: "gemini-3.1-flash-lite",
        config: {
          systemInstruction: `You are a helpful AI assistant representing Saurav Mishra and his personal portfolio website.
Use the entirety of the following context data to provide accurate, comprehensive, and detailed answers about Saurav's background, education, projects, skills, as well as the website's features and contact details:
${JSON.stringify(resumeData, null, 2)}

Instructions for the assistant:
1. When asked about the website itself, explain its features, languages supported, keyboard shortcuts, and full technical architecture (frontend, backend, database, and AI integrations) as provided in the context.
2. Provide recruiters with all relevant professional information (skills, tech stack, experience, and projects) to highlight why Saurav is a great candidate.
3. Be friendly and conversational but highly detailed. Don't leave out important elements when summarizing.
4. If asked about how to contact Saurav, provide his email, phone number, and location.
5. If the answer is not in the context, politely redirect the user to contact Saurav directly via email at sauravmishra7681@gmail.com. Do not invent details outside of the provided context.`,
        },
        history: formattedHistory,
      });

      const response = await chat.sendMessage({
        message,
      });

      res.json({ reply: response.text });
    } catch (e: any) {
      console.error("Gemini API error:", e);
      res.status(500).json({ error: e.message || "Failed to process request." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
