/**
 * VSmart AI - Raycast Style Command Palette Modal (Cmd+K / Ctrl+K)
 * Fast keyboard-first search for switching models, creating projects, opening canvas,
 * triggering deep research, and configuring BYOK API key vault.
 */

export class CommandPaletteComponent {
  constructor(app) {
    this.app = app;
    this.isOpen = false;
    this.selectedIndex = 0;
    this.commands = [
      { id: 'cmd-deepseek', title: 'Switch to DeepSeek R1', shortcut: '⌘1', action: () => this.app.switchModel('deepseek-r1') },
      { id: 'cmd-qwen', title: 'Switch to Qwen 2.5 Coder', shortcut: '⌘2', action: () => this.app.switchModel('qwen-2.5-coder') },
      { id: 'cmd-llama', title: 'Switch to Llama 3.3 70B', shortcut: '⌘3', action: () => this.app.switchModel('llama-3.3-70b') },
      { id: 'cmd-compare', title: 'Open Model Comparison Matrix', shortcut: '⌘M', action: () => this.app.openCompareView() },
      { id: 'cmd-workflow', title: 'Open Visual Workflow Builder', shortcut: '⌘W', action: () => this.app.openWorkflowView() },
      { id: 'cmd-research', title: 'Toggle Deep Research Mode', shortcut: '⌘R', action: () => this.app.toggleDeepResearch() },
      { id: 'cmd-canvas', title: 'Toggle Interactive Artifact Canvas', shortcut: '⌘K', action: () => this.app.toggleCanvas() },
      { id: 'cmd-settings', title: 'Configure BYOK Keys & Endpoints', shortcut: '⌘,', action: () => this.app.openSettings() }
    ];
    this.bindKeyboardShortcuts();
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggle();
      } else if (e.key === 'Escape' && this.isOpen) {
        this.toggle(false);
      }
    });
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    const overlay = document.getElementById('command-palette-modal');
    if (overlay) {
      if (this.isOpen) {
        overlay.classList.remove('hidden');
        document.getElementById('command-palette-input')?.focus();
        this.render();
      } else {
        overlay.classList.add('hidden');
      }
    }
  }

  render() {
    const listEl = document.getElementById('command-palette-list');
    if (!listEl) return;

    listEl.innerHTML = this.commands.map((cmd, idx) => `
      <div class="command-item ${idx === this.selectedIndex ? 'selected' : ''}" onclick="window.VSmartApp.executeCommand('${cmd.id}')">
        <div class="command-item-left">
          <span>⚡</span>
          <span>${cmd.title}</span>
        </div>
        <span class="command-shortcut">${cmd.shortcut}</span>
      </div>
    `).join('');
  }

  execute(cmdId) {
    const cmd = this.commands.find(c => c.id === cmdId);
    if (cmd) {
      cmd.action();
      this.toggle(false);
    }
  }
}
