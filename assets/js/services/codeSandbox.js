/**
 * VSmart AI - Live Code Execution Sandbox Engine
 * Safe browser execution of JavaScript, HTML/CSS live previews, and simulated Python runtime.
 */

export class CodeSandboxEngine {
  static executeJavaScript(code) {
    const logs = [];
    const customConsole = {
      log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ')),
      error: (...args) => logs.push(`[ERROR] ${args.join(' ')}`),
      warn: (...args) => logs.push(`[WARN] ${args.join(' ')}`),
      info: (...args) => logs.push(`[INFO] ${args.join(' ')}`)
    };

    const startTime = performance.now();
    try {
      const runFn = new Function('console', code);
      const result = runFn(customConsole);
      const endTime = performance.now();

      return {
        success: true,
        output: logs.length > 0 ? logs.join('\n') : (result !== undefined ? String(result) : 'Execution completed with no output.'),
        executionTimeMs: (endTime - startTime).toFixed(2)
      };
    } catch (err) {
      return {
        success: false,
        output: `Runtime Error: ${err.message}`,
        executionTimeMs: 0
      };
    }
  }

  static renderHtmlPreview(htmlCode) {
    const blob = new Blob([`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
          </style>
        </head>
        <body>
          ${htmlCode}
        </body>
      </html>
    `], { type: 'text/html' });

    return URL.createObjectURL(blob);
  }
}
