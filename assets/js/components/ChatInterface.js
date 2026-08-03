/**
 * VSmart AI - Chat Interface Component
 * Manages message lists, streaming typewriter UI, file upload attachments,
 * search citations bar, model pills, and input controls.
 */

import { MarkdownParser } from '../utils/markdown.js';

export class ChatInterfaceComponent {
  constructor(app) {
    this.app = app;
    this.enableWebSearch = false;
    this.deepResearch = false;
    this.selectedFiles = [];
  }

  renderMessages(chat) {
    const container = document.getElementById('messages-container');
    if (!container) return;

    if (!chat || !chat.messages || chat.messages.length === 0) {
      container.innerHTML = this.renderHeroState();
      return;
    }

    container.innerHTML = chat.messages.map(msg => this.renderMessageRow(msg)).join('');
    container.scrollTop = container.scrollHeight;
  }

  renderHeroState() {
    return `
      <div class="hero-welcome">
        <div class="hero-logo-large">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
        </div>
        <h1 class="hero-title">VSmart AI Enterprise Suite</h1>
        <p class="hero-subtitle">Unified multi-model routing across 22+ frontier AI models. Featuring <strong>All Free Tier Chinese AI Models</strong>, BYOK key vault, deep research mode, and interactive artifact canvas.</p>

        <!-- FREE CHINESE AI MODEL SUITE GRID IN HERO -->
        <div style="margin-bottom: 24px; width: 100%; max-width: 720px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 10px;">
            <span style="font-size: 11px; font-weight: 800; color: #818cf8; text-transform: uppercase; letter-spacing: 0.08em;">🇨🇳 Select Free AI Engine</span>
            <span style="font-size: 11px; color: #34d399; font-weight: 700;">● ZERO COST ACCESS</span>
          </div>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('deepseek-r1-free')">
              <span style="font-size:18px;">🧠</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">DeepSeek R1</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('kimi-moonshot-free')">
              <span style="font-size:18px;">🌙</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">Kimi 128k</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('qwen-2.5-coder-free')">
              <span style="font-size:18px;">💻</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">Qwen Coder</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('glm-4-flash-free')">
              <span style="font-size:18px;">⚡</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">GLM Flash</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('doubao-lite-free')">
              <span style="font-size:18px;">🚀</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">Doubao Lite</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('yi-lightning-free')">
              <span style="font-size:18px;">⚡</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">Yi Lightning</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('minimax-abab6.5s-free')">
              <span style="font-size:18px;">🔮</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">MiniMax</span>
              <span class="free-tag">FREE</span>
            </div>
            <div class="prompt-card" style="align-items:center; text-align:center; padding:10px 6px;" onclick="window.VSmartApp.switchModel('internlm-2.5-free')">
              <span style="font-size:18px;">📚</span>
              <span style="font-size:12px; font-weight:700; color:#fff;">InternLM</span>
              <span class="free-tag">FREE</span>
            </div>
          </div>
        </div>

        <div class="hero-quick-prompts">
          <div class="prompt-card" onclick="window.VSmartApp.sendQuickPrompt('Compare DeepSeek R1 and Kimi Moonshot architecture for long context synthesis')">
            <div class="prompt-card-title">⚔️ Compare AI Models</div>
            <div class="prompt-card-desc">Benchmark reasoning & coding metrics side-by-side</div>
          </div>
          <div class="prompt-card" onclick="window.VSmartApp.sendQuickPrompt('Conduct deep research on local self-hosted LLMs using Ollama and vLLM')">
            <div class="prompt-card-title">🔬 Deep Research Mode</div>
            <div class="prompt-card-desc">Multi-step autonomous web search & report synthesis</div>
          </div>
          <div class="prompt-card" onclick="window.VSmartApp.sendQuickPrompt('Create an interactive JavaScript chart artifact in Canvas')">
            <div class="prompt-card-title">📊 Visual Canvas Artifact</div>
            <div class="prompt-card-desc">Generate live React, HTML, Mermaid or Math proofs</div>
          </div>
          <div class="prompt-card" onclick="window.VSmartApp.sendQuickPrompt('Build a visual node workflow for multi-model translation')">
            <div class="prompt-card-title">⚡ Workflow Automation</div>
            <div class="prompt-card-desc">Chain triggers, models, search tools & code execution</div>
          </div>
        </div>
      </div>
    `;
  }

  renderMessageRow(msg) {
    const isUser = msg.role === 'user';
    const parsedHtml = MarkdownParser.parse(msg.content);

    return `
      <div class="message-row" id="msg-${msg.id}">
        <div class="message-avatar ${isUser ? 'avatar-user' : 'avatar-assistant'}">
          ${isUser ? 'U' : 'AI'}
        </div>
        <div class="message-content-wrapper">
          <div class="message-meta">
            <span class="message-sender-name">${isUser ? 'You' : 'VSmart Assistant'}</span>
            ${msg.modelId ? `<span class="model-tag">${msg.modelId}</span>` : ''}
            <span>${new Date(msg.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>

          ${msg.citations && msg.citations.length > 0 ? `
            <div class="search-citations-bar">
              ${msg.citations.map(c => `
                <a href="${c.url}" target="_blank" class="citation-chip">
                  🌐 <span>${c.domain || 'Source'}</span>
                </a>
              `).join('')}
            </div>
          ` : ''}

          <div class="message-body">${parsedHtml}</div>
        </div>
      </div>
    `;
  }

  appendStreamingMessage(msgId, modelId) {
    const container = document.getElementById('messages-container');
    if (!container) return;

    // Clear hero if present
    if (container.querySelector('.hero-welcome')) {
      container.innerHTML = '';
    }

    const row = document.createElement('div');
    row.className = 'message-row';
    row.id = `msg-${msgId}`;
    row.innerHTML = `
      <div class="message-avatar avatar-assistant">AI</div>
      <div class="message-content-wrapper">
        <div class="message-meta">
          <span class="message-sender-name">VSmart Assistant</span>
          <span class="model-tag">${modelId}</span>
          <span>Streaming...</span>
        </div>
        <div class="message-body" id="body-${msgId}"><span class="typing-cursor">▌</span></div>
      </div>
    `;
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
  }

  updateStreamingMessage(msgId, text, citations = null) {
    const bodyEl = document.getElementById(`body-${msgId}`);
    if (bodyEl) {
      bodyEl.innerHTML = MarkdownParser.parse(text) + '<span class="typing-cursor">▌</span>';
      const container = document.getElementById('messages-container');
      if (container) container.scrollTop = container.scrollHeight;
    }
  }

  finalizeStreamingMessage(msgId, fullText) {
    const bodyEl = document.getElementById(`body-${msgId}`);
    if (bodyEl) {
      bodyEl.innerHTML = MarkdownParser.parse(fullText);
    }
  }
}
