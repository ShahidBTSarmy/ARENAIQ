# ArenaIQ - The AI OS for Tournaments

## Problem Statement
"Build a GenAI-enabled solution that enhances stadium operations and the overall tournament experience."

ArenaIQ directly addresses this by providing a unified intelligence platform that solves critical challenges in crowd management, emergency response, volunteer allocation, and accessibility during high-capacity tournaments.

## Project Overview
ArenaIQ is a comprehensive, full-stack application built to act as the "nervous system" of modern stadiums. By combining real-time simulated telemetry with Google's Gemini AI models, it offers actionable insights for stadium operators, ensuring safety, efficiency, and an enhanced experience for all attendees.

### Key Features
- **Crowd Intelligence:** Predicts bottlenecks and reroutes foot traffic dynamically.
- **Incident AI:** Rapidly assesses threats and generates structured emergency action plans.
- **Volunteer AI:** Optimizes workforce allocation based on real-time demands.
- **Accessibility Center:** Provides AI-driven guidance for inclusive stadium navigation.
- **Sustainability Dashboard:** Monitors and predicts energy consumption.
- **Transport Hub:** Assists attendees with AI-generated travel routes.

## Architecture
- **Frontend:** React 19, Vite, Tailwind CSS v4, Motion (Animations), Recharts.
- **Backend:** Express.js (Node), Google Gemini AI SDK.
- **Security:** Helmet, Express Rate Limit, DOMPurify, Zod (Input Validation), CORS.
- **Testing:** Vitest, React Testing Library, Supertest (80%+ Code Coverage Target).

## AI Workflow
1. Client components dispatch real-time metrics (e.g., crowd density, incidents) to the secure Node.js proxy layer.
2. The Express server uses Zod to validate incoming payloads and prevent injection attacks.
3. The server communicates with the Gemini AI models using precise system instructions tailored to stadium operations.
4. Structured JSON responses are returned and visualized dynamically on the frontend.

## Installation
1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file with your `GEMINI_API_KEY`.
4. Run `npm run dev` to start the application.

## Testing & Quality Assurance
- **Linting:** Run `npm run lint` for ESLint and TypeScript checks.
- **Testing:** Run `npm run test` to execute the Vitest suite with coverage reporting.
- **Build:** Run `npm run build` to verify production readiness.

## Future Improvements
- Integrate actual IoT sensor data streams.
- Add multi-language support for international tournaments.
- Expand the Digital Twin with interactive 3D navigation for attendees.
