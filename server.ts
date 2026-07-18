import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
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
      const { message, history } = req.body;
      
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
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to generate response" });
    }
  });

  app.post("/api/insights", async (req, res) => {
    try {
      const { metrics } = req.body;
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
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to generate insights" });
    }
  });

  app.post("/api/crowd-intelligence", async (req, res) => {
    try {
      const { data } = req.body;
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
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to generate crowd insights" });
    }
  });

  app.post("/api/incident-ai", async (req, res) => {
    try {
      const { incidentType } = req.body;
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
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to generate incident report" });
    }
  });

  app.post("/api/volunteer-ai", async (req, res) => {
    try {
      const { tasks, volunteers } = req.body;
      const prompt = `You are a Volunteer Workload Optimization AI. Optimize tasks for volunteers: ${JSON.stringify(volunteers)} given tasks: ${JSON.stringify(tasks)}. Generate a JSON response: { "optimizationSummary": "...", "allocations": [{"volunteer": "name", "task": "task", "reason": "reason"}] }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.3 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to optimize volunteers" });
    }
  });

  app.post("/api/accessibility-ai", async (req, res) => {
    try {
      const { request } = req.body;
      const prompt = `You are an Accessibility AI Assistant. Respond to the user's request regarding accessibility in the stadium/tournament: "${request}". Keep it concise, helpful, and focused on accessibility features like wheelchair routes, audio guidance, etc. Return JSON: { "response": "..." }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.5 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to generate accessibility response" });
    }
  });

  app.post("/api/sustainability-ai", async (req, res) => {
    try {
      const { metrics } = req.body;
      const prompt = `You are a Sustainability AI. Generate an eco report based on: ${JSON.stringify(metrics)}. Return JSON: { "reportSummary": "...", "recommendations": ["rec 1", "rec 2"], "greenScore": 92 }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.3 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to generate sustainability report" });
    }
  });

  app.post("/api/transport-ai", async (req, res) => {
    try {
      const { location, destination } = req.body;
      const prompt = `You are an AI Travel Planner. Plan a route from ${location} to ${destination} considering current traffic, parking, metro, bus, walking. Return JSON: { "bestRoute": "...", "eta": "...", "alternatives": ["alt 1", "alt 2"] }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.4 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to plan travel" });
    }
  });

  app.post("/api/analytics-ai", async (req, res) => {
    try {
      const { data } = req.body;
      const prompt = `You are an Enterprise Analytics AI. Analyze: ${JSON.stringify(data)}. Return JSON: { "executiveSummary": "...", "trendAnalysis": "...", "revenueInsights": "...", "operationalEfficiency": "..." }`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json", temperature: 0.3 },
      });
      res.json(JSON.parse(response.text || '{}'));
    } catch (error) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: "Failed to analyze data" });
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
