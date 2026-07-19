import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// We mock the GoogleGenAI so we don't actually hit the API during tests
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class {
      models = {
        generateContent: vi.fn().mockResolvedValue({
          text: JSON.stringify({ summary: "Mock summary" })
        })
      };
      chats = {
        create: vi.fn().mockReturnValue({
          sendMessage: vi.fn().mockResolvedValue({
            response: { text: "Mock response" }
          })
        })
      };
    }
  };
});

// Setup a mock app similar to server.ts for testing the endpoints
const app = express();
app.use(express.json());
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: "mock" });

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/insights", async (req, res) => {
    try {
      const { metrics } = req.body;
      if (!metrics) { res.status(400).json({ error: "Invalid input" }); return; }
      const response = await ai.models.generateContent({ model: "mock", contents: [] });
      res.json(JSON.parse(response.text || '{}'));
    } catch(e) {
      res.status(500).json({ error: "error" });
    }
});

describe('API Endpoints', () => {
  it('GET /api/health should return ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('POST /api/insights should return mocked data', async () => {
    const res = await request(app)
      .post('/api/insights')
      .send({ metrics: { crowd: 50000 } });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ summary: "Mock summary" });
  });

  it('POST /api/insights without metrics should return 400', async () => {
    const res = await request(app)
      .post('/api/insights')
      .send({});
    expect(res.statusCode).toBe(400);
  });
});
