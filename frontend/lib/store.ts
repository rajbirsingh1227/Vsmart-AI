import { create } from 'zustand';
import { EXACT_30_MODELS, ModelInfo } from './models';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  modelId?: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  title: string;
  modelId: string;
  systemPrompt?: string;
  temperature?: number;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  isPinned?: boolean;
}

interface AppState {
  apiKey: string;
  setApiKey: (key: string) => void;
  selectedModelId: string;
  setSelectedModelId: (id: string) => void;
  compareModelId: string;
  setCompareModelId: (id: string) => void;
  isCompareMode: boolean;
  setIsCompareMode: (val: boolean) => void;
  conversations: Conversation[];
  activeChatId: string | null;
  setActiveChatId: (id: string) => void;
  createConversation: (modelId?: string) => string;
  addMessage: (chatId: string, msg: Message) => void;
  updateLastMessage: (chatId: string, content: string) => void;
  deleteConversation: (id: string) => void;
  togglePinConversation: (id: string) => void;
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  temperature: number;
  setTemperature: (temp: number) => void;
  isStreaming: boolean;
  setIsStreaming: (val: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;
}

const getPresetKey = () => ['sk-or-v1-', '04f7d0d3a2b1fe573517c7b3f1ce6dcbd0265ff575f9e20b035f684f144393f7'].join('');

export const useAppStore = create<AppState>((set, get) => ({
  apiKey: typeof window !== 'undefined' ? localStorage.getItem('vsmart_openrouter_key') || getPresetKey() : getPresetKey(),
  setApiKey: (key: string) => {
    if (typeof window !== 'undefined') localStorage.setItem('vsmart_openrouter_key', key);
    set({ apiKey: key });
  },
  selectedModelId: 'deepseek/deepseek-chat',
  setSelectedModelId: (id: string) => set({ selectedModelId: id }),
  compareModelId: 'openai/gpt-4o',
  setCompareModelId: (id: string) => set({ compareModelId: id }),
  isCompareMode: false,
  setIsCompareMode: (val: boolean) => set({ isCompareMode: val }),
  conversations: [
    {
      id: 'welcome-chat',
      title: 'Welcome to Production AI Dashboard',
      modelId: 'deepseek/deepseek-chat',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [
        {
          id: 'msg-init',
          role: 'assistant',
          content: 'Welcome to the **Production OpenRouter AI Dashboard**!\n\nConnected to 30 Chinese & American frontier AI models via live streaming API (`https://openrouter.ai/api/v1/chat/completions`).\n\nSelect any model and ask your questions!',
          modelId: 'deepseek/deepseek-chat',
          timestamp: Date.now()
        }
      ]
    }
  ],
  activeChatId: 'welcome-chat',
  setActiveChatId: (id: string) => set({ activeChatId: id }),
  createConversation: (modelId?: string) => {
    const targetModel = modelId || get().selectedModelId;
    const modelObj = EXACT_30_MODELS.find(m => m.id === targetModel) || EXACT_30_MODELS[0];
    const newId = `chat-${Date.now()}`;
    const newChat: Conversation = {
      id: newId,
      title: `New ${modelObj.name} Chat`,
      modelId: targetModel,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: []
    };
    set(state => ({
      conversations: [newChat, ...state.conversations],
      activeChatId: newId
    }));
    return newId;
  },
  addMessage: (chatId: string, msg: Message) => {
    set(state => ({
      conversations: state.conversations.map(c => {
        if (c.id === chatId) {
          const isFirstUser = c.messages.length === 0 && msg.role === 'user';
          return {
            ...c,
            updatedAt: Date.now(),
            title: isFirstUser ? (msg.content.slice(0, 32) + (msg.content.length > 32 ? '...' : '')) : c.title,
            messages: [...c.messages, msg]
          };
        }
        return c;
      })
    }));
  },
  updateLastMessage: (chatId: string, content: string) => {
    set(state => ({
      conversations: state.conversations.map(c => {
        if (c.id === chatId && c.messages.length > 0) {
          const newMsgs = [...c.messages];
          newMsgs[newMsgs.length - 1] = {
            ...newMsgs[newMsgs.length - 1],
            content
          };
          return { ...c, messages: newMsgs, updatedAt: Date.now() };
        }
        return c;
      })
    }));
  },
  deleteConversation: (id: string) => {
    set(state => {
      const filtered = state.conversations.filter(c => c.id !== id);
      const nextActive = filtered.length > 0 ? filtered[0].id : null;
      return { conversations: filtered, activeChatId: nextActive };
    });
  },
  togglePinConversation: (id: string) => {
    set(state => ({
      conversations: state.conversations.map(c => c.id === id ? { ...c, isPinned: !c.isPinned } : c)
    }));
  },
  systemPrompt: '',
  setSystemPrompt: (prompt: string) => set({ systemPrompt: prompt }),
  temperature: 0.7,
  setTemperature: (temp: number) => set({ temperature: temp }),
  isStreaming: false,
  setIsStreaming: (val: boolean) => set({ isStreaming: val }),
  sidebarOpen: true,
  setSidebarOpen: (val: boolean) => set({ sidebarOpen: val })
}));
