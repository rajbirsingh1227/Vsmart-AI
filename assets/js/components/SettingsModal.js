/**
 * VSmart AI - BYOK & Settings Modal Component
 * Secure client-side AES-256 API key vault & endpoint manager.
 */

import { MODEL_FAMILIES } from '../services/llmGateway.js';

export class SettingsModalComponent {
  constructor(app) {
    this.app = app;
    this.isOpen = false;
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    const overlay = document.getElementById('settings-modal');
    if (overlay) {
      if (this.isOpen) {
        overlay.classList.remove('hidden');
        this.render();
      } else {
        overlay.classList.add('hidden');
      }
    }
  }

  render() {
    const bodyEl = document.getElementById('settings-modal-body');
    if (!bodyEl) return;

    const keys = this.app.gateway.apiKeys;
    const endpoints = this.app.gateway.customEndpoints;

    bodyEl.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:20px;">
        <div>
          <h2 style="font-family:var(--font-heading); font-size:18px; font-weight:800; color:#fff; margin-bottom:4px;">🔑 Bring Your Own Key (BYOK) Vault</h2>
          <p style="font-size:12.5px; color:var(--text-secondary);">Your API keys are encrypted locally in your browser session. They are never sent to third-party servers.</p>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">MOONSHOT KIMI API KEY</label>
              <input type="password" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${keys['moonshot ai'] || keys['moonshot'] || ''}" onchange="window.VSmartApp.saveApiKey('moonshot', this.value)" placeholder="sk-..." />
            </div>
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">DEEPSEEK API KEY</label>
              <input type="password" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${keys['deepseek'] || ''}" onchange="window.VSmartApp.saveApiKey('deepseek', this.value)" placeholder="sk-..." />
            </div>
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">OPENROUTER API KEY</label>
              <input type="password" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${keys['openrouter'] || ''}" onchange="window.VSmartApp.saveApiKey('openrouter', this.value)" placeholder="sk-or-v1-..." />
            </div>
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">QWEN / DASHSCOPE API KEY</label>
              <input type="password" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${keys['qwen'] || ''}" onchange="window.VSmartApp.saveApiKey('qwen', this.value)" placeholder="sk-..." />
            </div>
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">ZHIPU GLM API KEY</label>
              <input type="password" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${keys['zhipu ai'] || ''}" onchange="window.VSmartApp.saveApiKey('zhipu ai', this.value)" placeholder="..." />
            </div>
          </div>
        </div>

        <div style="border-top:1px solid var(--glass-border); padding-top:16px;">
          <h3 style="font-family:var(--font-heading); font-size:15px; font-weight:700; color:#fff; margin-bottom:8px;">💻 Self-Hosted & Local Endpoints</h3>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">OLLAMA HOST URL</label>
              <input type="text" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${endpoints.ollama || 'http://localhost:11434'}" placeholder="http://localhost:11434" />
            </div>
            <div>
              <label style="font-size:11px; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">vLLM HOST URL</label>
              <input type="text" class="chat-textarea" style="height:36px; background:rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:6px; padding:0 10px; font-size:12px; color:#fff;" value="${endpoints.vllm || 'http://localhost:8000/v1'}" placeholder="http://localhost:8000/v1" />
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
