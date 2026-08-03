/**
 * VSmart AI - Lightweight Rich Markdown, Math, & Code Parser
 * Transforms raw streaming response text into rich HTML with syntax highlighting triggers,
 * LaTeX mathematical equation formatting, and Mermaid diagram code block tags.
 */

export class MarkdownParser {
  static parse(text) {
    if (!text) return '';

    let html = text;

    // Sanitize basic raw HTML tags while preserving markdown code blocks
    html = html
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Code Blocks (```lang ... ```)
    html = html.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
      const trimmedLang = (lang || 'code').toLowerCase();
      const codeId = `code-${Math.random().toString(36).substr(2, 9)}`;

      if (trimmedLang === 'mermaid') {
        return `<div class="mermaid-diagram-card" data-diagram="${encodeURIComponent(code)}">
                  <div class="code-header">
                    <span>📊 Mermaid Diagram</span>
                    <button class="copy-code-btn" onclick="window.VSmartApp.openDiagramInCanvas('${encodeURIComponent(code)}')">Open in Canvas</button>
                  </div>
                  <pre class="mermaid">${code}</pre>
                </div>`;
      }

      return `<div class="code-block-wrapper" id="${codeId}">
                <div class="code-header">
                  <span>${trimmedLang.toUpperCase()}</span>
                  <div style="display: flex; gap: 8px;">
                    <button class="copy-code-btn" onclick="window.VSmartApp.copyCode('${codeId}')">📋 Copy</button>
                    ${(trimmedLang === 'js' || trimmedLang === 'javascript' || trimmedLang === 'html') ? 
                      `<button class="copy-code-btn" style="color:#38bdf8" onclick="window.VSmartApp.executeCode('${codeId}', '${trimmedLang}')">▶ Execute</button>` : ''}
                  </div>
                </div>
                <pre><code class="language-${trimmedLang}">${code}</code></pre>
              </div>`;
    });

    // LaTeX Math Blocks $$ ... $$
    html = html.replace(/\$\$([\s\S]*?)\$\$/g, (match, math) => {
      return `<div class="latex-math-block">$$\\displaystyle ${math}$$</div>`;
    });

    // LaTeX Inline Math $ ... $
    html = html.replace(/\$([^\$\n]+)\$/g, (match, math) => {
      return `<span class="latex-math-inline">$${math}$</span>`;
    });

    // Citation tags [1], [2]
    html = html.replace(/\[(\d+)\]/g, '<sup class="citation-tag">[$1]</sup>');

    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3 style="font-family:var(--font-heading); font-size:16px; font-weight:700; margin:16px 0 8px 0; color:#fff;">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 style="font-family:var(--font-heading); font-size:18px; font-weight:800; margin:20px 0 10px 0; color:#fff; border-bottom:1px solid var(--glass-border); padding-bottom:4px;">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 style="font-family:var(--font-heading); font-size:22px; font-weight:800; margin:24px 0 12px 0; color:#fff;">$1</h1>');

    // Bold & Italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // Unordered Lists
    html = html.replace(/^\s*[-*+]\s+(.*$)/gim, '<li style="margin-left:20px; list-style-type:disc;">$1</li>');

    // Paragraphs
    html = html.replace(/\n\n/g, '</p><p>');

    return `<p>${html}</p>`;
  }
}
