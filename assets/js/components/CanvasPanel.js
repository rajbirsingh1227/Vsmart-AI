/**
 * VSmart AI - Interactive Canvas & Artifact Panel Component
 * Live split-screen workspace rendering HTML/JS sandbox previews, Mermaid diagrams,
 * LaTeX mathematical equations, and interactive data charts.
 */

import { CodeSandboxEngine } from '../services/codeSandbox.js';

export class CanvasPanelComponent {
  constructor(app) {
    this.app = app;
    this.activeTab = 'preview';
    this.currentArtifact = null;
  }

  showArtifact(artifact) {
    this.currentArtifact = artifact;
    const container = document.getElementById('canvas-container');
    if (container) {
      container.classList.remove('hidden');
      this.render();
    }
  }

  render() {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    const artifact = this.currentArtifact || {
      title: 'Interactive Dashboard Preview',
      type: 'html',
      code: `
        <div style="font-family:sans-serif; text-align:center; padding:30px;">
          <h2 style="color:#6366f1; margin-bottom:12px;">🚀 VSmart Canvas Live Runtime</h2>
          <p style="color:#94a3b8; max-width:400px; margin:0 auto 20px auto;">
            This interactive canvas renders live HTML, JavaScript, Mermaid diagrams, and LaTeX math proofs.
          </p>
          <button style="background:linear-gradient(135deg, #6366f1, #a855f7); border:none; color:#fff; padding:10px 20px; border-radius:8px; font-weight:600; cursor:pointer;" onclick="alert('VSmart Interactive Canvas Verified!')">
            Test Click Action
          </button>
        </div>
      `
    };

    container.innerHTML = `
      <div class="canvas-header">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-weight:700; font-size:13px; color:#fff;">📊 Artifact Canvas:</span>
          <span style="font-size:12px; color:var(--text-muted);">${artifact.title || 'Untitled'}</span>
        </div>

        <div class="canvas-tabs">
          <div class="canvas-tab ${this.activeTab === 'preview' ? 'active' : ''}" onclick="window.VSmartApp.switchCanvasTab('preview')">👁️ Live Preview</div>
          <div class="canvas-tab ${this.activeTab === 'code' ? 'active' : ''}" onclick="window.VSmartApp.switchCanvasTab('code')">💻 Code</div>
          <div class="canvas-tab ${this.activeTab === 'diagram' ? 'active' : ''}" onclick="window.VSmartApp.switchCanvasTab('diagram')">📊 Diagram</div>
          <button class="btn-icon" title="Close Canvas" onclick="window.VSmartApp.toggleCanvas(false)">✕</button>
        </div>
      </div>

      <div class="canvas-content" id="canvas-inner-body">
        ${this.renderActiveTabContent(artifact)}
      </div>
    `;
  }

  renderActiveTabContent(artifact) {
    if (this.activeTab === 'code') {
      return `
        <div class="code-block-wrapper" style="height:100%;">
          <pre style="height:100%; margin:0;"><code class="language-${artifact.type || 'html'}">${this.escapeHtml(artifact.code)}</code></pre>
        </div>
      `;
    }

    if (this.activeTab === 'diagram') {
      return `
        <div style="background:#0b0d14; border:1px solid var(--glass-border); border-radius:12px; padding:24px; text-align:center;">
          <h3 style="color:#fff; margin-bottom:16px;">Mermaid Workflow Graph</h3>
          <div style="background:rgba(255,255,255,0.03); border-radius:8px; padding:20px; font-family:var(--font-mono); font-size:13px; color:#a5b4fc; white-space:pre-wrap; text-align:left;">
${artifact.diagramCode || artifact.code}
          </div>
        </div>
      `;
    }

    // Default: Preview Tab
    const iframeSrc = CodeSandboxEngine.renderHtmlPreview(artifact.code);
    return `
      <iframe src="${iframeSrc}" style="width:100%; height:100%; min-height:480px; border:none; border-radius:12px; background:#0f172a;" title="Live Preview"></iframe>
    `;
  }

  escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
