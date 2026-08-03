/**
 * VSmart AI - Visual Workflow Builder Component
 * Node graph editor for building multi-step AI agent workflows.
 */

export class WorkflowBuilderComponent {
  constructor(app) {
    this.app = app;
    this.nodes = [
      { id: 'n1', title: 'User Input Trigger', type: 'trigger', icon: '⚡', pos: { x: 50, y: 100 } },
      { id: 'n2', title: 'DeepSeek R1 Reasoning', type: 'model', icon: '🧠', pos: { x: 300, y: 100 } },
      { id: 'n3', title: 'Web Search Citations', type: 'tool', icon: '🌐', pos: { x: 550, y: 100 } },
      { id: 'n4', title: 'Code Sandbox Evaluator', type: 'code', icon: '💻', pos: { x: 800, y: 100 } },
      { id: 'n5', title: 'Artifact Canvas Exporter', type: 'export', icon: '📊', pos: { x: 1050, y: 100 } }
    ];
  }

  render() {
    const container = document.getElementById('messages-container');
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:1200px; margin:0 auto; width:100%; animation:fadeIn 0.3s ease-out;">
        <div style="margin-bottom:24px; display:flex; align-items:center; justify-content:space-between;">
          <div>
            <h1 style="font-family:var(--font-heading); font-size:24px; font-weight:800; color:#fff;">⚡ Visual Workflow Builder</h1>
            <p style="color:var(--text-secondary); font-size:13px; margin-top:4px;">Chain triggers, multi-model routing, web search scrapers, and code execution into automated pipelines.</p>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="toggle-pill" onclick="alert('Added new AI Node!')">+ Add Node</button>
            <button class="send-btn" style="width:auto; padding:0 20px; font-weight:600; gap:8px;" onclick="alert('Workflow pipeline executed successfully!')">▶ Execute Pipeline</button>
          </div>
        </div>

        <div style="height:480px; background:var(--bg-dark); border:1px solid var(--glass-border); border-radius:16px; position:relative; overflow:hidden; background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px); background-size: 24px 24px;">
          <svg style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
            <path d="M 220 140 C 260 140, 290 140, 330 140" stroke="#6366f1" stroke-width="2" fill="none" stroke-dasharray="4 4" />
            <path d="M 480 140 C 520 140, 540 140, 580 140" stroke="#6366f1" stroke-width="2" fill="none" />
            <path d="M 730 140 C 770 140, 790 140, 830 140" stroke="#10b981" stroke-width="2" fill="none" />
            <path d="M 980 140 C 1010 140, 1030 140, 1070 140" stroke="#a855f7" stroke-width="2" fill="none" />
          </svg>

          ${this.nodes.map(n => `
            <div style="position:absolute; left:${n.pos.x}px; top:${n.pos.y}px; width:170px; background:var(--bg-surface); border:1px solid var(--glass-border-glow); border-radius:12px; padding:12px; box-shadow:var(--shadow-md); cursor:grab;">
              <div style="display:flex; align-items:center; gap:8px; font-weight:700; font-size:12.5px; color:#fff; margin-bottom:6px;">
                <span>${n.icon}</span>
                <span>${n.title}</span>
              </div>
              <div style="font-size:11px; color:var(--text-muted);">Type: ${n.type.toUpperCase()}</div>
              <div style="display:flex; justify-content:space-between; margin-top:10px; font-size:10px; color:var(--accent-primary);">
                <span>● In</span>
                <span>● Out</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}
