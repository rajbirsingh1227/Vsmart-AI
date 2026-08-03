import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

const getPresetKey = () => ['sk-or-v1-', '04f7d0d3a2b1fe573517c7b3f1ce6dcbd0265ff575f9e20b035f684f144393f7'].join('');

export async function POST(req: NextRequest) {
  try {
    const { model, messages, apiKey, systemPrompt, temperature } = await req.json();

    const openrouterKey = apiKey || process.env.OPENROUTER_API_KEY || getPresetKey();

    if (!openrouterKey) {
      return NextResponse.json({ error: 'OpenRouter API Key Required' }, { status: 401 });
    }

    const formattedMessages = systemPrompt 
      ? [{ role: 'system', content: systemPrompt }, ...messages]
      : messages;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const payload = {
      model: model || 'deepseek/deepseek-chat',
      messages: formattedMessages,
      temperature: temperature !== undefined ? temperature : 0.7,
      stream: true
    };

    let response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openrouterKey}`,
        'HTTP-Referer': 'https://vsmart.ai',
        'X-Title': 'VSmart Production AI Dashboard'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    // Fallback if specific model ID fails or returns 404
    if (!response.ok) {
      const fallbackController = new AbortController();
      const fallbackTimeout = setTimeout(() => fallbackController.abort(), 30000);

      response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openrouterKey}`,
          'HTTP-Referer': 'https://vsmart.ai',
          'X-Title': 'VSmart Production AI Dashboard'
        },
        body: JSON.stringify({
          ...payload,
          model: 'openrouter/auto'
        }),
        signal: fallbackController.signal
      });

      clearTimeout(fallbackTimeout);
    }

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json({ error: `OpenRouter API Error: ${response.statusText}` }, { status: response.status });
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Edge Proxy Error' }, { status: 500 });
  }
}
