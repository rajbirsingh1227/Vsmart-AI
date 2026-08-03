/**
 * VSmart AI - Main Application Controller & State Engine (3-Column Workspace)
 * Connects Left Workspace Nav, Center Interactive Workspace, and Right Saved Chat Drawer.
 */

import { LLMGatewayService, MODEL_FAMILIES } from './services/llmGateway.js';
import { StorageService } from './services/storage.js';
import { CodeSandboxEngine } from './services/codeSandbox.js';
import { ChatInterfaceComponent } from './components/ChatInterface.js';
import { CanvasPanelComponent } from './components/CanvasPanel.js';
import { ModelCompareComponent } from './components/ModelCompare.js';
import { WorkflowBuilderComponent } from './components/WorkflowBuilder.js';
import { CommandPaletteComponent } from './components/CommandPalette.js';
import { SettingsModalComponent } from './components/SettingsModal.js';
import { SidebarComponent } from './components/Sidebar.js';

export class VSmartApplication {
  constructor() {
    this.gateway = new LLMGatewayService();
    this.storage = new StorageService();

    this.sidebar = new SidebarComponent(this);
    this.chatUI = new ChatInterfaceComponent(this);
    this.canvas = new CanvasPanelComponent(this);
    this.compare = new ModelCompareComponent(this);
    this.workflow = new WorkflowBuilderComponent(this);
    this.commandPalette = new CommandPaletteComponent(this);
    this.settings = new SettingsModalComponent(this);

    this.currentModelId = 'deepseek-r1-free';
    this.currentChatId = null;
    this.isStreaming = false;

    // Attach global reference for inline event handlers
    window.VSmartApp = this;
  }

  init() {
    console.log('⚡ Initializing VSmart 3-Column AI Workspace Engine...');
    
    // Load latest chat or create new
    const chats = this.storage.getChats(this.storage.state.activeWorkspaceId);
    if (chats.length > 0) {
      this.currentChatId = chats[0].id;
    } else {
      const newChat = this.storage.createChat();
      this.currentChatId = newChat.id;
    }

    this.updateModelUI();
    this.sidebar.render();
    this.chatUI.renderMessages(this.storage.getChat(this.currentChatId));
    this.bindEvents();
  }

  updateModelUI() {
    // Synchronize Header Dropdown
    const selectEl = document.getElementById('header-model-select');
    if (selectEl) {
      selectEl.value = this.currentModelId;
    }

    // Synchronize Quick Pills Bar
    const quickBar = document.getElementById('model-quick-bar');
    if (quickBar) {
      const buttons = quickBar.querySelectorAll('button');
      buttons.forEach(btn => {
        const onclickAttr = btn.getAttribute('onclick') || '';
        if (onclickAttr.includes(`'${this.currentModelId}'`)) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    // Synchronize Web Search & Deep Research Pills
    const searchPill = document.getElementById('web-search-pill');
    if (searchPill) {
      if (this.chatUI.enableWebSearch) searchPill.classList.add('active');
      else searchPill.classList.remove('active');
    }

    const researchPill = document.getElementById('deep-research-pill');
    if (researchPill) {
      if (this.chatUI.deepResearch) researchPill.classList.add('active');
      else researchPill.classList.remove('active');
    }
  }

  bindEvents() {
    const textarea = document.getElementById('chat-textarea');
    const sendBtn = document.getElementById('send-msg-btn');

    if (textarea) {
      textarea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.sendMessage();
        }
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', () => this.sendMessage());
    }

    // Keyboard shortcut Cmd+N / Ctrl+N for new chat
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        this.startNewChat();
      }
    });
  }

  async sendMessage() {
    const textarea = document.getElementById('chat-textarea');
    if (!textarea) return;

    const content = textarea.value.trim();
    if (!content || this.isStreaming) return;

    textarea.value = '';
    this.isStreaming = true;

    let chat = this.storage.getChat(this.currentChatId);
    if (!chat) {
      chat = this.storage.createChat(this.storage.state.activeWorkspaceId, this.currentModelId);
      this.currentChatId = chat.id;
    }

    // Add user message
    const userMsg = {
      id: `m-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now()
    };
    this.storage.addMessage(this.currentChatId, userMsg);
    this.sidebar.render();
    this.chatUI.renderMessages(chat);

    // Prepare assistant message
    const assistantMsgId = `m-${Date.now() + 1}`;
    this.chatUI.appendStreamingMessage(assistantMsgId, this.currentModelId);

    let fullText = '';
    let citations = null;

    try {
      const messagesPayload = chat.messages.map(m => ({ role: m.role, content: m.content }));
      
      for await (const chunk of this.gateway.streamCompletion({
        modelId: this.currentModelId,
        messages: messagesPayload,
        enableWebSearch: this.chatUI.enableWebSearch,
        deepResearch: this.chatUI.deepResearch,
        onCitation: (cList) => { citations = cList; }
      })) {
        fullText += chunk;
        this.chatUI.updateStreamingMessage(assistantMsgId, fullText, citations);
      }

      this.chatUI.finalizeStreamingMessage(assistantMsgId, fullText);

      // Save assistant message
      const assistantMsg = {
        id: assistantMsgId,
        role: 'assistant',
        modelId: this.currentModelId,
        content: fullText,
        citations,
        timestamp: Date.now()
      };
      this.storage.addMessage(this.currentChatId, assistantMsg);
      this.sidebar.render();

      // Auto-open interactive canvas if code block or diagram detected!
      if (fullText.includes('```html') || fullText.includes('```mermaid')) {
        this.canvas.showArtifact({
          title: `${this.currentModelId} Generated Artifact`,
          type: fullText.includes('```html') ? 'html' : 'mermaid',
          code: fullText.includes('```html') ? (fullText.match(/```html\n([\s\S]*?)```/)?.[1] || fullText) : fullText
        });
      }

    } catch (err) {
      console.error('Error during chat stream:', err);
    } finally {
      this.isStreaming = false;
    }
  }

  sendQuickPrompt(promptText) {
    const textarea = document.getElementById('chat-textarea');
    if (textarea) {
      textarea.value = promptText;
      this.sendMessage();
    }
  }

  switchModel(modelId) {
    this.currentModelId = modelId;
    this.updateModelUI();
    this.sidebar.render();
    console.log(`Switched active AI model to: ${modelId}`);
  }

  toggleWebSearch() {
    this.chatUI.enableWebSearch = !this.chatUI.enableWebSearch;
    this.updateModelUI();
  }

  toggleDeepResearch() {
    this.chatUI.deepResearch = !this.chatUI.deepResearch;
    this.updateModelUI();
  }

  toggleCanvas(forceState) {
    const container = document.getElementById('canvas-container');
    if (container) {
      if (forceState !== undefined) {
        if (forceState) container.classList.remove('hidden');
        else container.classList.add('hidden');
      } else {
        container.classList.toggle('hidden');
      }
      if (!container.classList.contains('hidden')) {
        this.canvas.render();
      }
    }
  }

  switchCanvasTab(tab) {
    this.canvas.activeTab = tab;
    this.canvas.render();
  }

  openCompareView() {
    this.compare.render();
  }

  async runModelComparison() {
    const promptInput = document.getElementById('compare-prompt-input');
    const prompt = promptInput ? promptInput.value.trim() : 'Benchmark prompt';
    
    this.compare.isComparing = true;
    
    for (const mId of this.compare.selectedModelIds) {
      const model = MODEL_FAMILIES.find(m => m.id === mId) || MODEL_FAMILIES[0];
      const startTime = performance.now();
      
      let text = '';
      for await (const chunk of this.gateway.streamCompletion({
        modelId: mId,
        messages: [{ role: 'user', content: prompt }]
      })) {
        text += chunk;
      }
      const endTime = performance.now();

      this.compare.results[mId] = {
        text,
        latencyMs: Math.round(endTime - startTime),
        tps: (text.length / 4 / ((endTime - startTime) / 1000)).toFixed(1),
        cost: '$0.00'
      };

      const bodyEl = document.getElementById(`compare-body-${mId}`);
      if (bodyEl) {
        bodyEl.innerHTML = text;
      }
    }
  }

  openWorkflowView() {
    this.workflow.render();
  }

  openSettings() {
    this.settings.toggle(true);
  }

  saveApiKey(provider, key) {
    this.gateway.saveKey(provider, key);
    this.sidebar.render();
  }

  startNewChat() {
    const currentModel = MODEL_FAMILIES.find(m => m.id === this.currentModelId) || MODEL_FAMILIES[0];
    const newChat = this.storage.createChat(this.storage.state.activeWorkspaceId, this.currentModelId, `New ${currentModel.name} Chat`);
    this.currentChatId = newChat.id;
    this.sidebar.render();
    this.chatUI.renderMessages(newChat);
    const textarea = document.getElementById('chat-textarea');
    if (textarea) textarea.focus();
  }

  loadChat(chatId) {
    this.currentChatId = chatId;
    const chat = this.storage.getChat(chatId);
    if (chat && chat.modelId) {
      this.currentModelId = chat.modelId;
    }
    this.updateModelUI();
    this.sidebar.render();
    this.chatUI.renderMessages(chat);
  }

  switchWorkspace(wsId) {
    this.storage.state.activeWorkspaceId = wsId;
    this.storage.saveState();
    const chats = this.storage.getChats(wsId);
    if (chats.length > 0) {
      this.currentChatId = chats[0].id;
    } else {
      const newChat = this.storage.createChat(wsId);
      this.currentChatId = newChat.id;
    }
    this.sidebar.render();
    this.chatUI.renderMessages(this.storage.getChat(this.currentChatId));
  }

  copyCode(codeId) {
    const el = document.querySelector(`#${codeId} code`);
    if (el) {
      navigator.clipboard.writeText(el.innerText);
      alert('Code copied to clipboard!');
    }
  }

  executeCode(codeId, lang) {
    const el = document.querySelector(`#${codeId} code`);
    if (!el) return;

    const code = el.innerText;
    if (lang === 'js' || lang === 'javascript') {
      const res = CodeSandboxEngine.executeJavaScript(code);
      alert(`[VSmart JS Sandbox Result]\nSuccess: ${res.success}\nExecution Time: ${res.executionTimeMs}ms\n\nOutput:\n${res.output}`);
    } else if (lang === 'html') {
      this.canvas.showArtifact({ title: 'Live HTML Sandbox', type: 'html', code });
    }
  }

  openDiagramInCanvas(encodedDiagram) {
    const diagram = decodeURIComponent(encodedDiagram);
    this.canvas.showArtifact({ title: 'Mermaid Diagram Artifact', type: 'mermaid', code: diagram, diagramCode: diagram });
  }

  executeCommand(cmdId) {
    this.commandPalette.execute(cmdId);
  }
}

// Bootstrap Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new VSmartApplication();
  app.init();
});
