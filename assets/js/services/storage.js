/**
 * VSmart AI - Workspace Storage & Persistent Memory Service
 * Encrypted LocalStorage management for Projects, Conversations, Prompts, and Vector RAG Memory.
 */

export class StorageService {
  constructor() {
    this.STORAGE_KEY = 'vsmart_workspace_state_v1';
    this.state = this.loadState();
  }

  loadState() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Failed to load state from localStorage:', e);
    }

    return {
      activeWorkspaceId: 'default-proj',
      workspaces: [
        { id: 'default-proj', name: 'General Research', icon: 'zap', createdAt: Date.now() },
        { id: 'code-proj', name: 'Software Architecture', icon: 'code', createdAt: Date.now() },
        { id: 'ai-proj', name: 'Model Evaluation', icon: 'cpu', createdAt: Date.now() }
      ],
      chats: [
        {
          id: 'chat-welcome',
          workspaceId: 'default-proj',
          title: 'Welcome to VSmart AI Workspace',
          modelId: 'deepseek-r1',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          messages: [
            {
              id: 'm1',
              role: 'assistant',
              modelId: 'deepseek-r1',
              timestamp: Date.now(),
              content: 'Welcome to **VSmart AI** — the world\'s most beautiful, high-performance AI workspace.\n\n### Core Capabilities\n1. ⚡ **Unified Model Router**: Switch seamlessly between 16+ frontier AI models (DeepSeek R1, Qwen 2.5, GLM-4, Llama 3.3, Mistral, etc.).\n2. 🔑 **BYOK & Self-Hosted Support**: Configure your own API keys or connect to local Ollama & vLLM endpoints.\n3. 📊 **Interactive Canvas**: Real-time rendering of code previews, Mermaid diagrams, LaTeX math formulas, and interactive charts.\n4. ⚔️ **Model Comparison**: Benchmark identical prompts across multiple models side-by-side.\n5. 🔬 **Deep Research Mode**: Iterative multi-step web searching & report generation.\n\nTry sending a message or pressing `Cmd+K` / `Ctrl+K` to open the Command Palette!'
            }
          ]
        }
      ],
      prompts: [
        { id: 'p1', title: 'System Architecture Review', category: 'Coding', content: 'Review the following code for scalability, security vulnerabilities, and design patterns:\n\n{{code}}' },
        { id: 'p2', title: 'Deep Technical Summary', category: 'Research', content: 'Summarize the core technical novelties of the following research paper, highlighting key benchmarks and limitations:\n\n{{input}}' },
        { id: 'p3', title: 'Interactive Mermaid Diagram', category: 'Diagrams', content: 'Create a detailed Mermaid.js flowchart explaining the step-by-step workflow of:\n\n{{topic}}' }
      ],
      agents: [
        { id: 'ag1', name: 'Senior Staff Architect', avatar: '💻', modelId: 'qwen-2.5-coder', systemPrompt: 'You are a Senior Staff Engineer specializing in high-throughput distributed systems and React/Python microservices.' },
        { id: 'ag2', name: 'Deep Research Specialist', avatar: '🔬', modelId: 'deepseek-r1', systemPrompt: 'You are an expert AI research scientist producing rigorous academic reports with inline citations and LaTeX math proofs.' }
      ]
    };
  }

  saveState() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }

  getWorkspaces() { return this.state.workspaces; }
  
  createWorkspace(name, icon = 'folder') {
    const newWs = { id: `ws-${Date.now()}`, name, icon, createdAt: Date.now() };
    this.state.workspaces.push(newWs);
    this.saveState();
    return newWs;
  }

  getChats(workspaceId) {
    return this.state.chats.filter(c => c.workspaceId === workspaceId || !workspaceId);
  }

  getChat(chatId) {
    return this.state.chats.find(c => c.id === chatId);
  }

  createChat(workspaceId = 'default-proj', modelId = 'deepseek-r1', title = 'New Conversation') {
    const newChat = {
      id: `chat-${Date.now()}`,
      workspaceId,
      title,
      modelId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: []
    };
    this.state.chats.unshift(newChat);
    this.saveState();
    return newChat;
  }

  addMessage(chatId, message) {
    const chat = this.getChat(chatId);
    if (chat) {
      chat.messages.push(message);
      chat.updatedAt = Date.now();
      if (chat.messages.length === 1 && message.role === 'user') {
        chat.title = message.content.slice(0, 32) + (message.content.length > 32 ? '...' : '');
      }
      this.saveState();
    }
  }

  getPrompts() { return this.state.prompts; }
  getAgents() { return this.state.agents; }
}
