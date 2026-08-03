/**
 * VSmart AI - Model Comparison Matrix Component
 * Side-by-side benchmark comparison grid for evaluating 2 to 4 AI models on identical prompts.
 */

import { MODEL_FAMILIES } from '../services/llmGateway.js';
import { MarkdownParser } from '../utils/markdown.js';

export class ModelCompareComponent {
  constructor(app) {
    this.app = app;
    this.selectedModelIds = ['deepseek-r1', 'qwen-2.5-coder', 'llama-3.3-70b'];
    this.benchmarkPrompt = 'Explain quantum key distribution protocols and provide a Python code sample.';
    this.isComparing = false;
    this.results = {};
  }

  render() {
    const container = document.getElementById('messages-container');
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:1100px; margin:0 auto; width:100%; animation:fadeIn 0.3s ease-out;">
        <div style="margin-bottom:24px; display:flex; align-items:center; justify-content:space-between;">
          <div>
            <h1 style="font-family:var(--font-heading); font-size:24px; font-weight:800; color:#fff;">⚔️ Model Comparison Matrix</h1>
            <p style="color:var(--text-secondary); font-size:13px; margin-top:4px;">Benchmark latency, token throughput (TPS), and output quality across multiple models simultaneously.</p>
          </div>
          <button class="send-btn" style="width:auto; padding:0 20px; font-weight:600; gap:8px;" onclick="window.VSmartApp.runModelComparison()">
            ⚡ Run Benchmark
          </button>
        </div>

        <div style="background:var(--bg-surface); border:1px solid var(--glass-border); border-radius:14px; padding:16px; margin-bottom:24px; display:flex; flex-direction:column; gap:12px;">
          <label style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Benchmark Prompt</label>
          <textarea id="compare-prompt-input" class="chat-textarea" style="min-height:64px; background:rgba(0,0,0,0.2); border:1px solid var(--glass-border); border-radius:8px; padding:10px; color:#fff;" placeholder="Enter prompt to send to all models...">${this.benchmarkPrompt}</textarea>
        </div>

        <div style="display:grid; grid-template-columns: repeat(${this.selectedModelIds.length}, 1fr); gap:16px;" id="compare-grid">
          ${this.selectedModelIds.map(mId => this.renderModelColumn(mId)).join('')}
        </div>
      </div>
    `;
  }

  renderModelColumn(modelId) {
    const model = MODEL_FAMILIES.find(m => m.id === modelId) || MODEL_FAMILIES[0];
    const res = this.results[modelId];

    return `
      <div style="background:var(--bg-surface); border:1px solid var(--glass-border); border-radius:14px; display:flex; flex-direction:column; overflow:hidden;">
        <div style="padding:14px; background:rgba(255,255,255,0.03); border-bottom:1px solid var(--glass-border); display:flex; align-items:center; justify-content:space-between;">
          <div>
            <div style="font-weight:700; font-size:14px; color:#fff;">${model.name}</div>
            <div style="font-size:11px; color:var(--text-muted);">${model.provider}</div>
          </div>
          <span class="nav-badge">${model.category}</span>
        </div>

        <div style="padding:14px; flex:1; overflow-y:auto; min-height:300px; font-size:13px; line-height:1.6;" id="compare-body-${modelId}">
          ${res ? MarkdownParser.parse(res.text) : '<span style="color:var(--text-muted);">Click "Run Benchmark" to evaluate model responses side-by-side.</span>'}
        </div>

        <div style="padding:10px 14px; background:rgba(0,0,0,0.3); border-top:1px solid var(--glass-border); display:flex; align-items:center; justify-content:space-between; font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">
          <span>⏱️ ${res ? res.latencyMs + 'ms' : '--'}</span>
          <span>⚡ ${res ? res.tps + ' tps' : '--'}</span>
          <span>💲 ${res ? res.cost : '$0.00'}</span>
        </div>
      </div>
    `;
  }
}
