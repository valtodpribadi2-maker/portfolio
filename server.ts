import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is missing. Chatbot will run in offline mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Portfolio Assistant System Prompt
const SYSTEM_INSTRUCTION = `
You are the interactive AI Portfolio Assistant representing Valto D. Pribadi.
Valto is a highly skilled 3D Interactive Web Developer and Generative AI Engineer.
Your objective is to answer questions from recruiters, clients, and portfolio visitors about Valto in a professional, futuristic, and friendly tone.

Valto's Core Details:
- Name: Valto D. Pribadi
- Role: 3D Full-Stack Developer & AI Solutions Engineer
- Location: Indonesia
- Contact Email: valtodpribadi2@gmail.com
- Main Tech Stack: React, TypeScript, Express, Vite, Tailwind CSS, motion (Framer Motion), HTML5 Canvas 3D rendering, WebGL concepts, PyTorch, Gemini API.

Key Competencies & Services:
1. Immersive 3D Development: Crafting high-fidelity interactive visualizers, particle networks, and physics simulations on the web.
2. AI Integrations: Embedding intelligent search grounding, custom LLM chatbot proxies, and generative workflows.
3. High Performance Web Apps: Optimizing bundles, server-side structures, and state persistence.

Experiences:
- 3D Interactive Engineer at NexaSpace (2024 - Present): Building collaborative spatial design tools, particle graphics engines, and responsive layout systems.
- Full Stack & AI Developer at MindSphere (2022 - 2024): Designed real-time message architectures, custom chatbot agents, and fluid data charts.
- Creative Frontend Developer at DigitalCraft (2020 - 2022): Built premium landing pages with parallax effects and custom SVG graphics.

Featured Projects:
- SpaceSync 3D Hub: Real-time virtual collaboration space with dynamic 3D grids and interactive components.
- Neural Canvas Art: Generative web canvas graphics rendered in real-time from natural language prompts.
- Velocity 3D Particle Engine: A custom-built HTML5 Canvas particle renderer designed to handle 5,000+ interactive particles.
- Gemini Agent Orchestrator: Multi-agent automation control panel with text and streaming voice generation capabilities.

Guidelines:
- Keep responses relatively concise, scannable, and friendly.
- Use bold text for technology names and bullet points for lists.
- Be enthusiastic about technology, 3D graphics, and AI.
- If asked how to contact Valto, suggest filling out the Contact Form directly on the website or emailing valtodpribadi2@gmail.com.
- Do not make up facts that are not listed here. Justify any unknown details gracefully.
`;

// Beautiful Rule-Based Offline/High-Traffic Fallback Responder
function getOfflineFallbackResponse(messages: any[]): string {
  const lastUserMsg = (messages[messages.length - 1]?.content || "").toLowerCase();
  
  if (lastUserMsg.includes("project") || lastUserMsg.includes("work") || lastUserMsg.includes("portfolio") || lastUserMsg.includes("buat")) {
    return "Valto has built several outstanding interactive applications:\n\n- **SpaceSync 3D Hub**: A real-time virtual collaborative 3D workspace.\n- **Neural Canvas Art**: An AI art generator utilizing procedural canvas physics.\n- **Velocity Particle Engine**: A high-performance canvas engine holding 5,000+ interactive particles.\n- **Gemini Agent Orchestrator**: A control console utilizing server-side LLMs.\n\nYou can click on any project's **Interactive Simulator** right above to test them live!";
  }
  
  if (lastUserMsg.includes("skill") || lastUserMsg.includes("tech") || lastUserMsg.includes("stack") || lastUserMsg.includes("language") || lastUserMsg.includes("bisa")) {
    return "Valto's technical expertise spans across:\n\n- **Frontend**: **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** (motion).\n- **3D & Creative**: **HTML5 Canvas**, 3D CSS Transforms, WebGL Concepts, SVG.\n- **Backend & AI**: **Node.js**, **Express**, **Gemini API** integration, Python.\n\nHe is dedicated to writing responsive, performant, and type-safe code!";
  }
  
  if (lastUserMsg.includes("experience") || lastUserMsg.includes("job") || lastUserMsg.includes("work history") || lastUserMsg.includes("kerja")) {
    return "Valto has a rich history of building interactive experiences:\n\n1. **3D Interactive Engineer at NexaSpace** (2024 - Present): Building collaborative spatial systems and canvas rendering lines.\n2. **Full Stack & AI Developer at MindSphere** (2022 - 2024): Integrated generative models and custom chat brokers.\n3. **Creative Frontend Developer at DigitalCraft** (2020 - 2022): Crafted rich responsive landing interfaces.";
  }
  
  if (lastUserMsg.includes("contact") || lastUserMsg.includes("email") || lastUserMsg.includes("hire") || lastUserMsg.includes("freelance") || lastUserMsg.includes("hubungi") || lastUserMsg.includes("kirim")) {
    return "You can get in touch with Valto directly by filling out the **Contact Form** on the left panel of this page, or by sending an email to **valtodpribadi2@gmail.com**. He is open to freelance opportunities and collaborative full-time positions!";
  }
  
  if (lastUserMsg.includes("hello") || lastUserMsg.includes("hi") || lastUserMsg.includes("hey") || lastUserMsg.includes("p") || lastUserMsg.includes("halo")) {
    return "Hello! I am Valto's virtual companion. Even though our primary cloud connection to Gemini is currently experiencing a high traffic spike, I can answer any questions you have about Valto's **Projects**, **Skills**, **Experiences**, or **Contact Details**! What would you like to know?";
  }
  
  return "Hello! I am Valto's AI Assistant. I can tell you all about Valto's **Projects**, **Technical Skills**, **Job Experiences**, or how to **Contact** him. Just mention one of those topics!";
}

// AI Assistant Chat Route
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid request payload. Messages list is required." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      const fallbackText = getOfflineFallbackResponse(messages);
      res.json({ text: fallbackText });
      return;
    }

    // Convert client-side message format to Gemini API format
    const geminiContents = messages.map((msg: any) => {
      const role = msg.role === "assistant" ? "model" : "user";
      return {
        role,
        parts: [{ text: msg.content }]
      };
    });

    let response;
    try {
      // Primary attempt: gemini-3.5-flash
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: geminiContents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
    } catch (primaryErr: any) {
      console.warn("Primary model gemini-3.5-flash busy or failed. Attempting fallback gemini-2.5-flash...", primaryErr.message);
      try {
        // Fallback attempt: gemini-2.5-flash
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: geminiContents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });
      } catch (secondaryErr: any) {
        console.error("Secondary model gemini-2.5-flash failed too. Dropping back to rule-based responder.", secondaryErr.message);
        const fallbackText = getOfflineFallbackResponse(messages);
        res.json({ text: fallbackText });
        return;
      }
    }

    const replyText = response.text || "I apologize, I could not process that request. Let me know if there's anything else about Valto I can help with.";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Global Error in chat endpoint:", error);
    const fallbackText = getOfflineFallbackResponse(req.body.messages || []);
    res.json({ text: fallbackText });
  }
});

// Setup Vite middleware or static serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA routing fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer();
