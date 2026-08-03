'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, MessageSquare, Zap, Shield, Cpu, Code2, LineChart, Globe, 
  Search, Settings, Layers, Copy, Check, Play, Pause, Plus, Trash2, 
  Pin, Share2, RefreshCw, Send, Terminal, Flag, Key, CheckCircle2, 
  XCircle, Sliders, ChevronDown, Bot, User, Maximize2, Split
} from 'lucide-react';
import { EXACT_30_MODELS, ModelInfo } from '../lib/models';
import { useAppStore } from '../lib/store';

export default function DashboardPage() {
  const {
    apiKey, setApiKey,
    selectedModelId, setSelectedModelId,
    compareModelId, setCompareModelId,
    isCompareMode, setIsCompareMode,
    conversations, activeChatId, setActiveChatId,
    createConversation, addMessage, updateLastMessage,
    deleteConversation, togglePinConversation,
    systemPrompt, setSystemPrompt,
    temperature, setTemperature,
    isStreaming, setIsStreaming,
    sidebarOpen, setSidebarOpen
  } = useAppStore();

  const [inputPrompt, setInputPrompt] = useState('');
  const [modelSearch, setModelSearch] = useState('');
  const [showModelModal, setShowModelModal] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeChat = conversations.find(c => c.id === activeChatId) || conversations[0];
  const activeModelObj = EXACT_30_MODELS.find(m => m.id === selectedModelId) || EXACT_30_MODELS[0];
  const compareModelObj = EXACT_30_MODELS.find(m => m.id === compareModelId) || EXACT_30_MODELS[18];

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages, isStreaming]);

  // Keyboard Shortcuts (Ctrl+K, Ctrl+N)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowModelModal(prev => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        createConversation();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [createConversation]);

  // Test OpenRouter Connection Button
  const testOpenRouterConnection = async () => {
    setTestStatus('testing');
    try {
      const res = await fetch('https://openrouter.ai/api/v1/models', {
        headers: { 'Authorization': `Bearer ${apiKey}` }
      });
      if (res.ok) {
        setTestStatus('success');
      } else {
        setTestStatus('error');
      }
    } catch {
      setTestStatus('error');
    }
  };

  // Send Message to OpenRouter API
  const handleSendMessage = async () => {
    if (!inputPrompt.trim() || isStreaming || !activeChat) return;

    const userText = inputPrompt.trim();
    setInputPrompt('');
    setIsStreaming(true);

    const userMsgId = `msg-${Date.now()}`;
    addMessage(activeChat.id, {
      id: userMsgId,
      role: 'user',
      content: userText,
      timestamp: Date.now()
    });

    const assistantMsgId = `msg-${Date.now() + 1}`;
    addMessage(activeChat.id, {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      modelId: selectedModelId,
      timestamp: Date.now()
    });

    try {
      const payloadMessages = [...activeChat.messages, { role: 'user', content: userText }].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: selectedModelId,
          messages: payloadMessages,
          apiKey,
          systemPrompt,
          temperature
        })
      });

      if (!res.ok || !res.body) {
        throw new Error(`API Error: ${res.statusText}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') break;
            try {
              const parsed = JSON.parse(dataStr);
              const token = parsed.choices?.[0]?.delta?.content || '';
              if (token) {
                accumulatedText += token;
                updateLastMessage(activeChat.id, accumulatedText);
              }
            } catch {}
          }
        }
      }
    } catch (err: any) {
      console.error('[Client Send Error]:', err);
      updateLastMessage(activeChat.id, `⚠️ Error connecting to ${activeModelObj.name}: ${err.message || 'Network Timeout'}. Please check your OpenRouter key.`);
    } finally {
      setIsStreaming(false);
    }
  };

  const filteredModels = EXACT_30_MODELS.filter(m => 
    m.name.toLowerCase().includes(modelSearch.toLowerCase()) ||
    m.provider.toLowerCase().includes(modelSearch.toLowerCase()) ||
    m.id.toLowerCase().includes(modelSearch.toLowerCase())
  );

  return (
    <div className="flex h-screen w-screen bg-[#070709] text-slate-100 overflow-hidden font-sans">
      {/* COLUMN 1: SIDEBAR */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-16'} bg-[#10121a]/90 backdrop-blur-xl border-r border-white/10 flex flex-col transition-all duration-300 z-20`}>
        <div className="h-16 px-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-black text-white text-sm shadow-lg shadow-indigo-500/25 shrink-0">
              VS
            </div>
            {sidebarOpen && (
              <span className="font-extrabold text-base tracking-tight whitespace-nowrap">
                VSmart <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">AI Gateway</span>
              </span>
            )}
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5">
            <Layers className="w-4 h-4" />
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-3">
          <button 
            onClick={() => createConversation()}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition"
          >
            <Plus className="w-4 h-4" />
            {sidebarOpen && <span>New Chat (Ctrl+N)</span>}
          </button>
        </div>

        {/* Conversations History */}
        <div className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {sidebarOpen && <div className="px-2 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Recent Conversations</div>}
          {conversations.map(c => (
            <div 
              key={c.id} 
              onClick={() => setActiveChatId(c.id)}
              className={`group flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-xs font-medium transition ${c.id === activeChatId ? 'bg-indigo-600/20 border border-indigo-500/30 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <MessageSquare className="w-4 h-4 text-indigo-400 shrink-0" />
              {sidebarOpen && (
                <>
                  <span className="flex-1 truncate">{c.title}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteConversation(c.id); }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        {/* OpenRouter Key Footer */}
        <div className="p-3 border-t border-white/10">
          <button 
            onClick={() => setShowKeyModal(true)}
            className="w-full bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-2.5 flex items-center justify-between text-xs text-emerald-400 font-semibold hover:bg-emerald-500/20 transition"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <Key className="w-4 h-4 text-emerald-400 shrink-0" />
              {sidebarOpen && <span className="truncate">OpenRouter Vault</span>}
            </div>
            {sidebarOpen && <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded-md font-bold">ACTIVE</span>}
          </button>
        </div>
      </aside>

      {/* COLUMN 2: MAIN WORKSPACE */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#070709]">
        {/* Header */}
        <header className="h-16 px-6 bg-[#10121a]/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between z-10">
          {/* Model Selector Dropdown Button */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowModelModal(true)}
              className="flex items-center gap-3 bg-[#181b26] border border-indigo-500/30 hover:border-indigo-500/60 rounded-xl px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-indigo-500/10 transition"
            >
              <span className="text-base">{activeModelObj.icon || '🧠'}</span>
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span>{activeModelObj.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 bg-indigo-500/20 text-indigo-300 rounded font-semibold">{activeModelObj.region === 'CN' ? '🇨🇳 CN' : '🇺🇸 US'}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-normal">{activeModelObj.provider} • {activeModelObj.contextWindow}</span>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
            </button>

            {/* Compare Mode Toggle */}
            <button 
              onClick={() => setIsCompareMode(!isCompareMode)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition ${isCompareMode ? 'bg-purple-600 text-white border-purple-500' : 'bg-[#181b26] text-slate-400 border-white/10 hover:text-white'}`}
            >
              <Split className="w-3.5 h-3.5" />
              <span>Compare Mode</span>
            </button>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            <button onClick={() => setShowKeyModal(true)} className="p-2.5 rounded-xl bg-[#181b26] border border-white/10 text-slate-300 hover:text-white transition" title="API Key Vault">
              <Key className="w-4 h-4 text-emerald-400" />
            </button>
            <button onClick={() => setShowSettingsModal(true)} className="p-2.5 rounded-xl bg-[#181b26] border border-white/10 text-slate-300 hover:text-white transition" title="Settings">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Chat / Compare Split Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Selected Model Chat Container */}
          <div className="flex-1 flex flex-col min-w-0">
            <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar">
              {activeChat?.messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-indigo-500/20 mb-6">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-extrabold mb-2">Connected to {activeModelObj.name}</h2>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {activeModelObj.desc}. Ask any question, generate code, or run complex reasoning prompts!
                  </p>
                  <div className="grid grid-cols-2 gap-3 w-full">
                    <button onClick={() => setInputPrompt('Who is Prime Minister of India?')} className="p-3 rounded-xl bg-[#13151c] border border-white/10 hover:border-indigo-500/50 text-left text-xs font-medium text-slate-300 hover:text-white transition">
                      👑 Who is Prime Minister of India?
                    </button>
                    <button onClick={() => setInputPrompt('Explain OSPF routing protocol with Cisco config')} className="p-3 rounded-xl bg-[#13151c] border border-white/10 hover:border-indigo-500/50 text-left text-xs font-medium text-slate-300 hover:text-white transition">
                      🌐 Explain OSPF Routing Protocol
                    </button>
                    <button onClick={() => setInputPrompt('Write Python code for Merge Sort algorithm')} className="p-3 rounded-xl bg-[#13151c] border border-white/10 hover:border-indigo-500/50 text-left text-xs font-medium text-slate-300 hover:text-white transition">
                      🐍 Write Python Merge Sort Code
                    </button>
                    <button onClick={() => setInputPrompt('What is quantum entanglement?')} className="p-3 rounded-xl bg-[#13151c] border border-white/10 hover:border-indigo-500/50 text-left text-xs font-medium text-slate-300 hover:text-white transition">
                      ⚛️ What is Quantum Entanglement?
                    </button>
                  </div>
                </div>
              ) : (
                activeChat?.messages.map(m => {
                  const isUser = m.role === 'user';
                  const modelObj = EXACT_30_MODELS.find(x => x.id === (m.modelId || selectedModelId)) || activeModelObj;
                  return (
                    <div key={m.id} className={`flex gap-4 max-w-4xl mx-auto ${isUser ? 'justify-end' : 'justify-start'}`}>
                      {!isUser && (
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shrink-0 shadow-lg shadow-indigo-500/20">
                          {modelObj.icon || '🧠'}
                        </div>
                      )}

                      <div className={`space-y-1 max-w-3xl ${isUser ? 'items-end' : 'items-start'}`}>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold px-1">
                          <span>{isUser ? 'You' : modelObj.name}</span>
                          {!isUser && <span className="bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded">{modelObj.provider}</span>}
                          <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>

                        <div className={`p-4 rounded-2xl text-xs leading-relaxed ${isUser ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-none shadow-lg shadow-indigo-500/20' : 'bg-[#13151c] border border-white/10 text-slate-200 rounded-bl-none'}`}>
                          <div className="whitespace-pre-wrap">{m.content}</div>
                        </div>
                      </div>

                      {isUser && (
                        <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0">
                          U
                        </div>
                      )}
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Wrapper */}
            <div className="p-4 bg-[#10121a]/90 border-t border-white/10 backdrop-blur-xl">
              <div className="max-w-4xl mx-auto relative bg-[#181b26] border border-white/15 focus-within:border-indigo-500/70 rounded-2xl p-3 shadow-2xl transition">
                <textarea 
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={`Ask ${activeModelObj.name} anything... (Enter to send, Shift+Enter for new line)`}
                  rows={2}
                  className="w-full bg-transparent text-white placeholder-slate-500 text-xs outline-none resize-none"
                />

                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">Ctrl+K Models</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">Ctrl+N New Chat</span>
                  </div>

                  <button 
                    onClick={handleSendMessage}
                    disabled={isStreaming || !inputPrompt.trim()}
                    className="h-8 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 font-bold text-xs text-white flex items-center gap-1.5 shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Model Comparison Side Panel (When Enabled) */}
          {isCompareMode && (
            <div className="w-1/2 border-l border-white/10 flex flex-col bg-[#0b0c12]">
              <div className="h-12 px-4 bg-[#10121a] border-b border-white/10 flex items-center justify-between text-xs font-bold">
                <span className="text-purple-400">⚔️ Compare Model Side-by-Side</span>
                <select 
                  value={compareModelId}
                  onChange={(e) => setCompareModelId(e.target.value)}
                  className="bg-[#181b26] border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white outline-none"
                >
                  {EXACT_30_MODELS.map(m => (
                    <option key={m.id} value={m.id}>{m.name} ({m.provider})</option>
                  ))}
                </select>
              </div>
              <div className="flex-1 p-4 overflow-y-auto text-xs text-slate-400">
                <div className="p-4 rounded-xl bg-[#13151c] border border-white/10 text-slate-300">
                  <h4 className="font-bold text-white mb-1">{compareModelObj.name}</h4>
                  <p className="text-[11px] text-slate-400">{compareModelObj.desc}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL 1: EXACT 30 MODELS SELECTOR MODAL (CTRL+K) */}
      {showModelModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#10121a] border border-white/15 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                <h3 className="font-extrabold text-base text-white">Select Model (30 Exact Models Catalog)</h3>
              </div>
              <button onClick={() => setShowModelModal(false)} className="text-slate-400 hover:text-white text-lg">✕</button>
            </div>

            {/* Search Input */}
            <div className="p-4 border-b border-white/10 bg-[#161824]">
              <div className="flex items-center gap-2 bg-[#0c0d14] border border-white/10 rounded-xl px-3 py-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  placeholder="Search models by name, provider, or ID..."
                  className="bg-transparent text-xs text-white outline-none w-full placeholder-slate-500"
                />
              </div>
            </div>

            {/* Models List Grid */}
            <div className="flex-1 p-4 overflow-y-auto space-y-6 custom-scrollbar">
              {/* Chinese Models Section */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  <span>🇨🇳 Chinese Frontier Models (18 Models)</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {filteredModels.filter(m => m.region === 'CN').map(m => (
                    <div 
                      key={m.id}
                      onClick={() => { setSelectedModelId(m.id); setShowModelModal(false); }}
                      className={`p-3 rounded-xl border cursor-pointer transition ${m.id === selectedModelId ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' : 'bg-[#141622] border-white/10 text-slate-300 hover:border-indigo-500/50 hover:bg-[#1a1d2d]'}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-xs text-white">{m.name}</span>
                        <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded font-bold">{m.contextWindow}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mb-1">{m.id}</div>
                      <div className="text-[10px] text-slate-400">{m.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* American Models Section */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-bold text-purple-400 uppercase tracking-wider">
                  <span>🇺🇸 American Frontier Models (12 Models)</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {filteredModels.filter(m => m.region === 'US').map(m => (
                    <div 
                      key={m.id}
                      onClick={() => { setSelectedModelId(m.id); setShowModelModal(false); }}
                      className={`p-3 rounded-xl border cursor-pointer transition ${m.id === selectedModelId ? 'bg-purple-600/20 border-purple-500 text-white shadow-lg shadow-purple-500/10' : 'bg-[#141622] border-white/10 text-slate-300 hover:border-purple-500/50 hover:bg-[#1a1d2d]'}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-xs text-white">{m.name}</span>
                        <span className="text-[9px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded font-bold">{m.contextWindow}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mb-1">{m.id}</div>
                      <div className="text-[10px] text-slate-400">{m.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: OPENROUTER API KEY VAULT & TEST CONNECTION */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#10121a] border border-white/15 rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-emerald-400" />
                <h3 className="font-extrabold text-base text-white">OpenRouter API Key Vault</h3>
              </div>
              <button onClick={() => setShowKeyModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Enter your OpenRouter API Key (<code className="text-emerald-400">sk-or-v1-...</code>). Your key is stored securely in local state and used directly for streaming.
            </p>

            <div className="space-y-2">
              <label className="text-[11px] font-extrabold text-slate-300 uppercase tracking-wider">OPENROUTER API KEY</label>
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-or-v1-..."
                className="w-full bg-[#181b26] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            {/* Test Connection Button */}
            <div className="flex items-center justify-between pt-2">
              <button 
                onClick={testOpenRouterConnection}
                disabled={testStatus === 'testing'}
                className="px-4 py-2 rounded-xl bg-slate-800 border border-white/10 hover:bg-slate-700 text-xs font-bold text-white flex items-center gap-2 transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testStatus === 'testing' ? 'animate-spin' : ''}`} />
                <span>Test Connection</span>
              </button>

              {testStatus === 'success' && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Connected to OpenRouter!</span>
                </div>
              )}

              {testStatus === 'error' && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-red-400">
                  <XCircle className="w-4 h-4" />
                  <span>Connection Failed</span>
                </div>
              )}
            </div>

            <button 
              onClick={() => setShowKeyModal(false)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 font-bold text-xs text-white shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition"
            >
              Save Key & Close
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: SETTINGS & TEMPERATURE MODAL */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#10121a] border border-white/15 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                <h3 className="font-extrabold text-base text-white">System Settings</h3>
              </div>
              <button onClick={() => setShowSettingsModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-extrabold text-slate-300 uppercase tracking-wider">System Prompt Persona</label>
                <textarea 
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  placeholder="You are an expert AI software architect..."
                  rows={3}
                  className="w-full mt-1 bg-[#181b26] border border-white/15 rounded-xl p-3 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                  <span>Temperature</span>
                  <span className="text-indigo-400">{temperature}</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>

            <button 
              onClick={() => setShowSettingsModal(false)}
              className="w-full py-2.5 rounded-xl bg-indigo-600 font-bold text-xs text-white hover:bg-indigo-500 transition"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
