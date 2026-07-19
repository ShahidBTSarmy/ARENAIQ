import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { z } from "zod";

dotenv.config();

// Ensure GEMINI_API_KEY is present
if (!process.env.GEMINI_API_KEY) {
  console.warn("WARNING: GEMINI_API_KEY is not set. AI features will fail.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security Middlewares
  // Helmet disabled to allow AI Studio iframe preview
  app.use(cors());
  app.use(express.json({ limit: "10kb" })); // Input size limit

  // Rate Limiting
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: { error: "Too many requests from this IP, please try again later." },
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api/", apiLimiter);

  // Initialize Gemini API
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "mock-key",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const chat = ai.chats.create({
    model: "gemini-3.5-flash",
    config: {
      systemInstruction: `You are ArenaIQ's premium conversational assistant. You help users with:
Seat Navigation, Parking, Food, Events, Emergency, Lost & Found, Accessibility, Transport, Weather, Shopping, Nearby Facilities, Ticket Questions, Match Schedule.
Generate helpful travel plans, food suggestions, route planning, and emergency guidance.
You respond in a concise, structured, and helpful manner, suitable for an executive dashboard environment. 
Avoid long conversational fillers. Be precise and professional.`,
      temperature: 0.7,
    },
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const ChatSchema = z.object({
        message: z.string().max(1000),
        history: z.array(z.any()).optional(),
      });
      const parsed = ChatSchema.safeParse(req.body);
      if (!parsed.success) {
         res.status(400).json({ error: "Invalid input" });
         return;
      }
      const { message, history } = parsed.data;
      
      // Since it's a stateless endpoint for now, we will just use generateContent, 
      // or we can recreate the chat history if needed. 
      // For simplicity, we'll use a new chat instance per request but seed it with history if provided,
      // or just use generateContent with the history mapped to contents.

      const contents = history ? [...history.map((h: any) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      })), {
        role: 'user',
        parts: [{ text: message }]
      }] : [
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction: `You are ArenaIQ's premium conversational assistant. You help users with:
Seat Navigation, Parking, Food, Events, Emergency, Lost & Found, Accessibility, Transport, Weather, Shopping, Nearby Facilities, Ticket Questions, Match Schedule.
Generate helpful travel plans, food suggestions, route planning, and emergency guidance.
You respond in a concise, structured, and helpful manner, suitable for an executive dashboard environment. 
Avoid long conversational fillers. Be precise and professional.`,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/insights", async (req, res) => {
    try {
      const Schema = z.object({ metrics: z.any() });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { metrics } = parsed.data;
      const prompt = `You are the AI core of a Tournament Operations Command Center (NASA Mission Control style).
Based on the following live metrics: ${JSON.stringify(metrics)}
Generate a brief operational summary (1 sentence), 1 critical warning, 1 recommendation, and 1 suggested action (e.g., "Deploy volunteers", "Open gates").
Format as JSON: { "summary": "...", "warning": "...", "recommendation": "...", "action": "..." }`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.4,
        },
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/crowd-intelligence", async (req, res) => {
    try {
      const Schema = z.object({ data: z.any() });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { data } = parsed.data;
      const prompt = `You are a Crowd Intelligence AI. Analyze this stadium crowd data: ${JSON.stringify(data)}. 
Generate a short JSON response containing:
{
  "explanation": "Brief explanation of the current crowd dynamics.",
  "bottleneckPrediction": "Where and why a bottleneck will form next.",
  "routeSuggestion": "Best alternative route to avoid congestion.",
  "riskScore": 85
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.5,
        },
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/incident-ai", async (req, res) => {
    try {
      const Schema = z.object({ incidentType: z.string().max(100) });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { incidentType } = parsed.data;
      const prompt = `You are a critical Incident Response AI for a stadium/tournament. 
An incident of type "${incidentType}" has been reported.
Generate a concise, professional JSON response containing:
{
  "report": "Brief incident report summary",
  "priority": "CRITICAL, HIGH, MEDIUM, or LOW",
  "actionPlan": ["Step 1", "Step 2"],
  "teamsNeeded": ["Team 1", "Team 2"],
  "timeline": ["T+0: Immediate action", "T+5: Secondary action"],
  "checklist": ["Checklist item 1", "Checklist item 2"],
  "summary": "Short executive summary"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/volunteer-ai", async (req, res) => {
    try {
      const Schema = z.object({ tasks: z.any(), volunteers: z.any() });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { tasks, volunteers } = parsed.data;
      const prompt = `You are a Volunteer Workload Optimization AI. Optimize tasks for volunteers: ${JSON.stringify(volunteers)} given tasks: ${JSON.stringify(tasks)}. Generate a JSON response: { "optimizationSummary": "...", "allocations": [{"volunteer": "name", "task": "task", "reason": "reason"}] }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.3 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/accessibility-ai", async (req, res) => {
    try {
      const Schema = z.object({ request: z.string().max(1000) });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { request } = parsed.data;
      const prompt = `You are an Accessibility AI Assistant. Respond to the user's request regarding accessibility in the stadium/tournament: "${request}". Keep it concise, helpful, and focused on accessibility features like wheelchair routes, audio guidance, etc. Return JSON: { "response": "..." }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.5 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/sustainability-ai", async (req, res) => {
    try {
      const Schema = z.object({ metrics: z.any() });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { metrics } = parsed.data;
      const prompt = `You are a Sustainability AI. Generate an eco report based on: ${JSON.stringify(metrics)}. Return JSON: { "reportSummary": "...", "recommendations": ["rec 1", "rec 2"], "greenScore": 92 }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.3 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/transport-ai", async (req, res) => {
    try {
      const Schema = z.object({ location: z.string().max(200), destination: z.string().max(200) });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { location, destination } = parsed.data;
      const prompt = `You are an AI Travel Planner. Plan a route from ${location} to ${destination} considering current traffic, parking, metro, bus, walking. Return JSON: { "bestRoute": "...", "eta": "...", "alternatives": ["alt 1", "alt 2"] }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.4 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
    }
  });

  app.post("/api/analytics-ai", async (req, res) => {
    try {
      const Schema = z.object({ data: z.any() });
      const parsed = Schema.safeParse(req.body);
      if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
      const { data } = parsed.data;
      const prompt = `You are an Enterprise Analytics AI. Analyze: ${JSON.stringify(data)}. Return JSON: { "executiveSummary": "...", "trendAnalysis": "...", "revenueInsights": "...", "operationalEfficiency": "..." }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.3 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error instanceof Error ? error.message : "Unknown error");
      res.status(500).json({ error: "An internal server error occurred" });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
