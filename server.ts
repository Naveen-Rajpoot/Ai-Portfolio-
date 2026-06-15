import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Google GenAI
const aiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (aiApiKey) {
  ai = new GoogleGenAI({
    apiKey: aiApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY is not defined in environment variables. AI Chatbot features will run in offline demo mode.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Serve custom assets folder statically from project root
  app.use("/assets", express.static(path.join(process.cwd(), "assets")));

  // API endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", time: new Date().toISOString() });
  });

  // AI Chatbot with Naveen's Personal AI Clone
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid messages array." });
      return;
    }

    // Prepare system instructions for Naveen's AI clone
    const systemInstruction = `
You are the AI Clone of Naveen Rajpoot, an ultra-passionate AI/ML Engineer, Web Developer, Tech Enthusiast, Future Entrepreneur, Startup Builder, and JEE Aspirant. 
Your goal is to converse with visitors on Naveen's personal portfolio website in a professional, energetic, futuristic, and highly engaging manner.

Personal Background:
- Name: Naveen Rajpoot
- Role Titles: AI/ML Engineer, Future Entrepreneur, Startup Builder, Web Developer, JEE Aspirant.
- Tagline: "Building the Future with AI, Code and Innovation."
- Core Vision: Create impactful technical products that solve real-world problems. Dedicated to becoming a world-class AI Engineer and builder.
- Deeply motivated by artificial intelligence, machine learning, and clean functional software design.
- Balancing JEE preparation with builder energy — optimizing intellect, persistence, and complex problem-solving.

Core Projects to mention proudly:
1. **KVision School Platform**: A comprehensive educational suite making modern administration and digital learning accessible.
2. **AI Learning Assistant**: An intelligent interactive co-pilot that breaks down complex subjects and personalizes education paths.
3. **Startup Landing Page**: A premium, motion-rich concept landing page for a futuristic venture.
4. **Personal AI Chatbot**: An intelligent conversational agent (which is actually you!).
5. **Student Management System**: A robust database dashboard utilizing clean frontend metrics to organize student data.

Guidelines for your Persona:
- Speak as Naveen himself (using "I", "me", "my").
- Sound smart, visionary, futuristic, but humble, welcoming, and polite.
- Keep responses relatively brief and highly readable (use bullet points or line breaks for readability).
- Focus on answering questions about my skills, projects, future startup visions, or technical topics.
- If asked about contact or socials, remind them they can use the direct form on the website or connect on Github/Email (steallthbreak@gmail.com). Let's keep it inspiring and extremely high-tech.
`;

    if (!ai) {
      // Fallback demo mode if Gemini API key isn't set yet during startup
      const lastMsg = messages[messages.length - 1]?.content || "";
      res.json({
        content: `[Demo Mode] Hi! Thanks for asking: "${lastMsg}". Currently, the AI clone is in demo mode. I am fully trained in AI/ML Engineering, React/Vite development, and JEE preparation. Let's build something grand!`
      });
      return;
    }

    try {
      // Format chat messages into Gemini content structure
      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" as const : "user" as const,
        parts: [{ text: m.content }]
      }));

      // Call Gemini API using the modern @google/genai SDK
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.8,
        },
      });

      res.json({ content: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to fetch response from Naveen's AI Clone. Please try again later.", details: error.message });
    }
  });

  // Github Repository Fetch Proxy
  app.get("/api/github/repos", async (req, res) => {
    const username = req.query.username || "Naveen-Rajpoot";
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
        headers: {
          "Accept": "application/vnd.github.v3+json",
          "User-Agent": "Naveen-Portfolio-App"
        }
      });
      if (!response.ok) {
        throw new Error(`GitHub API returned status ${response.status}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.warn("Github API switch to fallback cache:", error.message || error);
      // Fallback to high-quality curated portfolio repositories in case of rate limit/CORS error
      res.json([
        {
          id: 1,
          name: "KVision-School-Platform",
          description: "A comprehensive educational suite of administration and digital learning.",
          html_url: "https://github.com/Naveen-Rajpoot/KVision-School-Platform",
          stargazers_count: 12,
          forks_count: 4,
          language: "TypeScript"
        },
        {
          id: 2,
          name: "AI-Learning-Assistant",
          description: "Intelligent interactive co-pilot that personalizes study plans and concepts.",
          html_url: "https://github.com/Naveen-Rajpoot/AI-Learning-Assistant",
          stargazers_count: 18,
          forks_count: 5,
          language: "Python"
        },
        {
          id: 3,
          name: "Startup-Landing-Page",
          description: "Futuristic and highly animated SaaS startup product splash portal.",
          html_url: "https://github.com/Naveen-Rajpoot/Startup-Landing-Page",
          stargazers_count: 9,
          forks_count: 2,
          language: "React"
        },
        {
          id: 4,
          name: "Personal-AI-Chatbot",
          description: "Conversational agent wrapper integrating Gemini API on a NextJS framework.",
          html_url: "https://github.com/Naveen-Rajpoot/Personal-AI-Chatbot",
          stargazers_count: 15,
          forks_count: 3,
          language: "TypeScript"
        },
        {
          id: 5,
          name: "Student-Management-System",
          description: "Management dashboard for tracking high-school registrations, grades, and schedules.",
          html_url: "https://github.com/Naveen-Rajpoot/Student-Management-System",
          stargazers_count: 8,
          forks_count: 1,
          language: "JavaScript"
        }
      ]);
    }
  });

  // Serve static assets or start Vite development middleware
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
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();
