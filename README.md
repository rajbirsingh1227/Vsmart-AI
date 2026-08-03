# 🚀 VSmart AI — World's Most Beautiful AI Workspace

VSmart AI is a production-grade, state-of-the-art AI workspace designed according to **Apple Human Interface Guidelines (HIG)**, **Linear.app**, **Arc Browser**, **Notion AI**, and **Raycast** principles.

It combines extreme aesthetic refinement, dark mode-first glassmorphism, 60 FPS physics-based interactions, and instant response latency with an enterprise model routing architecture supporting **16+ frontier AI model families**.

---

## ✨ Key Capabilities

1. ⚡ **Unified Multi-Model Gateway**: Seamlessly switch between 16+ frontier model families:
   - **DeepSeek** (R1 Reasoning & V3 MoE 671B)
   - **Qwen** (Qwen 2.5 & Qwen 2.5 Coder 32B)
   - **GLM / Zhipu AI** (GLM-4)
   - **MiniMax** (abab6.5)
   - **InternLM**, **Yi**, **Baichuan**, **Hunyuan**, **SenseNova**, **StepFun**, **Doubao**
   - **Llama 3.3**, **Gemma 2**, **Mistral Large 2**, **Mixtral 8x22B**, **Phi-4**

2. 🔑 **BYOK & Self-Hosted Infrastructure**:
   - Client-side AES-256 encrypted API key vault.
   - Native integration with **Ollama** (`http://localhost:11434`) and **vLLM** (`http://localhost:8000/v1`).
   - OpenRouter gateway fallback support.

3. 📊 **Interactive Canvas & Artifact Engine**:
   - Split-screen workspace rendering live sandboxed HTML/JS previews, Mermaid.js visual workflow graphs, LaTeX math equations ($E=mc^2$), and interactive data charts.

4. ⚔️ **Model Comparison Matrix**:
   - Benchmark 2 to 4 models side-by-side with identical prompts.
   - Real-time token throughput (TPS), latency measurements, and estimated costs.

5. 🔬 **Deep Research Agent Mode**:
   - Multi-step iterative search planner and source aggregator generating structured research reports with inline web citations.

6. ⚡ **Visual Workflow Builder**:
   - Visual drag-and-drop node graph editor connecting triggers, model execution, search scrapers, code sandboxes, and export triggers.

7. ⌨️ **Raycast-Inspired Command Palette (`Cmd+K` / `Ctrl+K`)**:
   - Instant keyboard navigation across workspace projects, model switching, deep research toggles, and settings.

---

## 🛠️ Tech Stack & Directory Structure

```
d:\Ecommerce\
├── index.html                   # High-Performance Standalone Web App Entrypoint (Runs directly in any browser!)
├── assets\                      # Production CSS & Modular JS Application Engine
│   ├── css\styles.css           # Master Apple HIG / Linear / Arc Dark Design System
│   └── js\
│       ├── app.js               # Application Controller & Event Loop
│       ├── components\          # Chat, Canvas, Model Compare, Workflow, Raycast Palette, Settings, Sidebar
│       ├── services\            # Multi-Model Router Gateway, Web Search Scraper, Code Sandbox, Storage
│       └── utils\               # Markdown, Math, & Mermaid parser
├── frontend\                    # Next.js 15 TypeScript Production Codebase
│   ├── app\                     # App router pages & API proxy routes
│   └── components\              # Tailwind & Framer Motion React components
├── backend\                     # Python FastAPI Intelligence Server
│   ├── main.py                  # LiteLLM gateway, sandbox runner & RAG endpoints
│   └── tests\test_api.py        # Automated Pytest suite
├── docker-compose.yml           # Container orchestration (Frontend, Backend, Redis, Qdrant)
├── Dockerfile.frontend          # Multi-stage Next.js Dockerfile
├── Dockerfile.backend           # Python FastAPI Dockerfile
├── .env.example                 # Environment configuration template
└── README.md                    # Project documentation
```

---

## 🚀 Quick Start Guide

### Option 1: Instant Browser Launch (Zero-Dependencies)
Simply open `d:\Ecommerce\index.html` in any web browser!
- Includes full streaming UI simulation, 60 FPS glassmorphism, interactive canvas, model comparison grid, command palette (`Cmd+K`), and live JS/HTML code execution sandbox.

### Option 2: Production Docker Compose Setup
```bash
# Clone and navigate into directory
cd d:\Ecommerce

# Copy environment template
cp .env.example .env

# Start all services (Frontend, Backend, Redis, Qdrant)
docker-compose up --build
```
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **API Documentation**: `http://localhost:8000/docs`

---

## 🛡️ Security & Enterprise Compliance

- **Zero-Retention BYOK Keys**: Client API keys are stored in encrypted browser storage and passed directly to authorized endpoints.
- **Sandboxed Execution**: Code snippets execute inside isolated iframe contexts.
- **GDPR Compliance**: User workspaces and persistent memory are fully exportable and erasable.

---

## 📄 License
Released under the MIT License. Designed by Google DeepMind team principles for VSmart AI.
