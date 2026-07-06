# CivicMind AI — AI-Powered Multi-Agent Decision Intelligence Platform

CivicMind AI is an AI-powered Decision Intelligence Platform designed to help municipal authorities, organizations, and emergency response crews make real-time, data-backed decisions.

This project coordinates multiple autonomous AI agents (ingestion, prediction, vision, analysis, synthesis, alerting) to analyze live telemetry, retrieve relevant municipal documents, predict risk curves, and dispatch alerts to operational nodes.

---

## Key Features

1. **AI Chat Assistant**: Submit natural language queries and trigger multi-agent orchestration flows.
2. **Visual Agent Orchestration**: View execution states, tasks, and results for Data, Forecast, Vision, Recommendation, Report, and Notification agents in real time.
3. **Interactive Telemetry Map**: Clickable vector SVG map layers (incident pins, heatmaps, risk zones, and standby resources) dynamically updated by AI alarms.
4. **Predictive Analytics Charts**: Interactive Recharts plots tracking metric trends, community epidemiological counts, and resource distributions.
5. **PDF Compilation**: Assembly and local download of styled executive briefings and technical audits.
6. **Explainable Recommendations**: Detailed logs tracing decisions back to IoT nodes and RAG policy manuals.

---

## Getting Started & Configuration

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* NPM (comes packaged with Node.js)

### 1. Environment Variable Configuration

To integrate real AI processing with Google Gemini models, you must configure your API credentials:

1. Copy the `.env.example` template file to `.env.local` in the project root:
   ```bash
   cp .env.example .env.local
   ```
2. Open the newly created **`.env.local`** file.
3. Replace the placeholder value for `GEMINI_API_KEY` with your actual API key from [Google AI Studio](https://aistudio.google.com/):
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

*Note: If the `GEMINI_API_KEY` is not configured, the platform fails gracefully and automatically falls back to simulated multi-agent JSON summaries, allowing you to demo the platform out-of-the-box.*

### 2. Installing Dependencies
Install all package configurations:
```bash
npm install
```

### 3. Launching the Development Server
Run the local server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the dashboard.

---

## Project Directory Architecture

* `/src/app/` — App Router pages (Dashboard, AI Assistant, Analytics, Agents, Reports, Settings, secure server `/api/chat/` route).
* `/src/components/` — Sidebar layouts, navbar items, alerts centers, and the dynamic vector SVG Map.
* `/src/context/` — Context provider coordinating theme toggles, live alert indices, and visual step playback.
* `/src/agents/` — Modular AI agent nodes (Data, Forecast, Vision, Recommendation, Report, Notification).
* `/src/services/` — GCP mock wrappers (BigQuery, GCS, Vertex AI, Maps) and Gemini API content generators.
* `/src/lib/` — TF-IDF RAG search retrieval files and mathematical prediction modules.
* `/src/types/` — Shared structural JSON types.
