/**
 * VSmart AI - Left Sidebar Component
 * Manages project workspace switching, "+ New Chat" trigger, capability navigation,
 * and quick presets for all free Chinese AI models.
 */

import { MODEL_FAMILIES } from '../services/llmGateway.js';

export class SidebarComponent {
  constructor(app) {
    this.app = app;
  }

  render() {
    const sidebarEl = document.getElementById('app-sidebar');
    if (!sidebarEl) return;

    const storage = this.app.storage;
    const workspaces = storage.getWorkspaces();
    const activeWsId = storage.state.activeWorkspaceId;
    const freeModels = MODEL_FAMILIES.filter(m => m.isFree);

    sidebarEl.innerHTML = `
      <div class="sidebar-header">
        <a href="#" class="brand-logo">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
          </div>
          <span>VSmart <span class="brand-badge">AI</span></span>
        </a>
        <button class="btn-icon active" title="Start New Conversation (Cmd+N)" onclick="window.VSmartApp.startNewChat()">✏️</button>
      </div>

      <div class="sidebar-content">
        <!-- Main New Chat Trigger -->
        <div style="padding:0 4px 6px 4px;">
          <button class="send-btn" style="width:100%; height:40px; font-size:13px; font-weight:700; justify-content:center; gap:8px; box-shadow:var(--shadow-glow);" onclick="window.VSmartApp.startNewChat()">
            <span style="font-size:16px;">+</span>
            <span>New Chat</span>
            <span style="font-size:10px; opacity:0.8; margin-left:auto; background:rgba(255,255,255,0.2); padding:1px 5px; border-radius:4px;">⌘N</span>
          </button>
        </div>

        <div class="nav-section">
          <div class="nav-section-title">Projects & Workspaces</div>
          ${workspaces.map(ws => `
            <div class="nav-item ${ws.id === activeWsId ? 'active' : ''}" onclick="window.VSmartApp.switchWorkspace('${ws.id}')">
              <span>📁</span>
              <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ws.name}</span>
            </div>
          `).join('')}
        </div>

        <div class="nav-section">
          <div class="nav-section-title">🇨🇳 Free Chinese AI Models</div>
          ${freeModels.slice(0, 8).map(m => `
            <div class="nav-item ${m.id === this.app.currentModelId ? 'active' : ''}" onclick="window.VSmartApp.switchModel('${m.id}')">
              <span style="font-size:12px;">🧠</span>
              <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${m.name.replace(' [FREE]', '')}</span>
              <span class="free-tag">FREE</span>
            </div>
          `).join('')}
        </div>

        <div class="nav-section">
          <div class="nav-section-title">Capabilities</div>
          <div class="nav-item" onclick="window.VSmartApp.openCompareView()">
            <span>⚔️</span>
            <span>Model Matrix</span>
            <span class="nav-badge">Compare</span>
          </div>
          <div class="nav-item" onclick="window.VSmartApp.openWorkflowView()">
            <span>⚡</span>
            <span>Workflow Builder</span>
            <span class="nav-badge">Visual</span>
          </div>
          <div class="nav-item" onclick="window.VSmartApp.toggleCanvas(true)">
            <span>📊</span>
            <span>Artifact Canvas</span>
          </div>
        </div>
      </div>

      <div class="sidebar-footer">
        <div class="byok-status-card" onclick="window.VSmartApp.openSettings()" style="cursor:pointer;">
          <div class="byok-status-indicator">
            <span class="status-dot"></span>
            <span>BYOK Vault Active</span>
          </div>
          <span style="color:var(--text-muted); font-size:10px;">Config ⚙️</span>
        </div>
      </div>
    `;

    // Render Right Drawer Saved Chat History
    this.renderRightDrawer();
  }

  renderRightDrawer() {
    const drawerEl = document.getElementById('drawer-chat-list');
    if (!drawerEl) return;

    const storage = this.app.storage;
    const chats = storage.getChats(storage.state.activeWorkspaceId);

    if (chats.length === 0) {
      drawerEl.innerHTML = `
        <div style="padding:20px 10px; text-align:center; color:var(--text-muted); font-size:12px;">
          No saved chats yet. Click <strong>+ New Chat</strong> on the left to start!
        </div>
      `;
      return;
    }

    drawerEl.innerHTML = chats.map(c => `
      <div class="chat-history-item ${c.id === this.app.currentChatId ? 'active' : ''}" onclick="window.VSmartApp.loadChat('${c.id}')">
        <span style="font-size:14px;">💬</span>
        <div style="display:flex; flex-direction:column; min-width:0; flex:1;">
          <div class="chat-item-title">${c.title || 'Conversation'}</div>
          <div class="chat-item-date">${new Date(c.updatedAt || Date.now()).toLocaleDateString([], { month: 'short', day: 'numeric' })}</div>
        </div>
      </div>
    `).join('');
  }
}
