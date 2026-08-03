export interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  region: 'CN' | 'US';
  contextWindow: string;
  pricingPrompt: string;
  pricingCompletion: string;
  desc: string;
  isReasoning?: boolean;
}

export const EXACT_30_MODELS: ModelInfo[] = [
  // 🇨🇳 Chinese Models Section (18 Models)
  { id: 'deepseek/deepseek-chat', name: 'DeepSeek V3', provider: 'DeepSeek', region: 'CN', contextWindow: '64K', pricingPrompt: '$0.14/M', pricingCompletion: '$0.28/M', desc: 'Flagship 671B MoE Model with Ultra-Fast Latency' },
  { id: 'deepseek/deepseek-r1', name: 'DeepSeek R1 Reasoning', provider: 'DeepSeek', region: 'CN', contextWindow: '64K', pricingPrompt: '$0.55/M', pricingCompletion: '$2.19/M', desc: 'Chain-of-Thought Reasoning Engine', isReasoning: true },
  { id: 'qwen/qwen3-235b-a22b', name: 'Qwen3 235B', provider: 'Alibaba Qwen', region: 'CN', contextWindow: '128K', pricingPrompt: '$0.40/M', pricingCompletion: '$1.20/M', desc: 'Alibaba 2026 Flagship Multilingual Model' },
  { id: 'qwen/qwen3-72b', name: 'Qwen3 72B', provider: 'Alibaba Qwen', region: 'CN', contextWindow: '128K', pricingPrompt: '$0.30/M', pricingCompletion: '$0.90/M', desc: 'High Efficiency 72B Open Intelligence' },
  { id: 'qwen/qwen2.5-max', name: 'Qwen2.5 Max', provider: 'Alibaba Qwen', region: 'CN', contextWindow: '128K', pricingPrompt: '$1.60/M', pricingCompletion: '$6.40/M', desc: 'Enterprise Grade General Intelligence' },
  { id: '01-ai/yi-lightning', name: 'Yi Lightning', provider: '01.AI', region: 'CN', contextWindow: '16K', pricingPrompt: '$0.10/M', pricingCompletion: '$0.20/M', desc: 'Ultra High-Speed Low Latency Model' },
  { id: '01-ai/yi-large-turbo', name: 'Yi Large Turbo', provider: '01.AI', region: 'CN', contextWindow: '16K', pricingPrompt: '$0.24/M', pricingCompletion: '$0.48/M', desc: 'High Quality Large Scale Assistant' },
  { id: 'zhipuai/glm-4-plus', name: 'GLM-4 Plus', provider: 'Zhipu AI', region: 'CN', contextWindow: '128K', pricingPrompt: '$0.70/M', pricingCompletion: '$1.40/M', desc: 'Zhipu Enterprise Tool & Agent Engine' },
  { id: 'zhipuai/glm-4-long', name: 'GLM-4 Long 1M', provider: 'Zhipu AI', region: 'CN', contextWindow: '1M', pricingPrompt: '$0.15/M', pricingCompletion: '$0.30/M', desc: '1 Million Token Context Window' },
  { id: 'baichuan/baichuan4-turbo', name: 'Baichuan4 Turbo', provider: 'Baichuan', region: 'CN', contextWindow: '32K', pricingPrompt: '$0.20/M', pricingCompletion: '$0.40/M', desc: 'Fast Chinese Knowledge & RAG Model' },
  { id: 'baichuan/baichuan4-air', name: 'Baichuan4 Air', provider: 'Baichuan', region: 'CN', contextWindow: '16K', pricingPrompt: '$0.08/M', pricingCompletion: '$0.16/M', desc: 'Lightweight Enterprise Engine' },
  { id: 'minimax/minimax-text-01', name: 'MiniMax Text-01 456B', provider: 'MiniMax', region: 'CN', contextWindow: '1M', pricingPrompt: '$0.20/M', pricingCompletion: '$1.10/M', desc: '456B Parameter 1M Context MoE Model' },
  { id: 'minimax/abab7', name: 'MiniMax ABAB7', provider: 'MiniMax', region: 'CN', contextWindow: '128K', pricingPrompt: '$0.30/M', pricingCompletion: '$0.90/M', desc: 'Advanced Conversational Reasoning Model' },
  { id: 'tencent/hunyuan-large', name: 'Hunyuan Large', provider: 'Tencent', region: 'CN', contextWindow: '256K', pricingPrompt: '$0.50/M', pricingCompletion: '$1.50/M', desc: 'Tencent Flagship 389B Open MoE' },
  { id: 'tencent/hunyuan-turbo', name: 'Hunyuan Turbo', provider: 'Tencent', region: 'CN', contextWindow: '64K', pricingPrompt: '$0.15/M', pricingCompletion: '$0.45/M', desc: 'High Throughput Commercial Assistant' },
  { id: 'sensetime/sensenova-turbo', name: 'SenseNova Turbo', provider: 'SenseTime', region: 'CN', contextWindow: '32K', pricingPrompt: '$0.20/M', pricingCompletion: '$0.40/M', desc: 'SenseTime Multimodal Intelligence' },
  { id: 'moonshot/moonshot-v1-128k', name: 'Moonshot 128K', provider: 'Moonshot AI', region: 'CN', contextWindow: '128K', pricingPrompt: '$0.80/M', pricingCompletion: '$2.40/M', desc: '128K Document RAG Specialist' },
  { id: 'stepfun/step-2-16k', name: 'Step-2 16K', provider: 'StepFun', region: 'CN', contextWindow: '16K', pricingPrompt: '$0.30/M', pricingCompletion: '$0.90/M', desc: 'StepFun MoE Multilingual Model' },

  // 🇺🇸 American Models Section (12 Models)
  { id: 'openai/gpt-4o', name: 'GPT-4o', provider: 'OpenAI', region: 'US', contextWindow: '128K', pricingPrompt: '$2.50/M', pricingCompletion: '$10.00/M', desc: 'Flagship Omni Multimodal Model' },
  { id: 'openai/gpt-4o-mini', name: 'GPT-4o Mini', provider: 'OpenAI', region: 'US', contextWindow: '128K', pricingPrompt: '$0.15/M', pricingCompletion: '$0.60/M', desc: 'Fast, Affordable Multimodal Model' },
  { id: 'openai/gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI', region: 'US', contextWindow: '128K', pricingPrompt: '$10.00/M', pricingCompletion: '$30.00/M', desc: 'High Capacity GPT-4 Architecture' },
  { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', region: 'US', contextWindow: '200K', pricingPrompt: '$3.00/M', pricingCompletion: '$15.00/M', desc: 'Industry Standard for Coding & Writing' },
  { id: 'anthropic/claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', region: 'US', contextWindow: '200K', pricingPrompt: '$15.00/M', pricingCompletion: '$75.00/M', desc: 'Deep Analysis & Complex Reasoning' },
  { id: 'google/gemini-2.0-pro', name: 'Gemini 2.0 Pro', provider: 'Google', region: 'US', contextWindow: '2M', pricingPrompt: '$1.25/M', pricingCompletion: '$5.00/M', desc: 'Next-Gen 2M Context Reasoning' },
  { id: 'google/gemini-2.0-flash', name: 'Google Gemini 2.0 Flash', provider: 'Google', region: 'US', contextWindow: '1M', pricingPrompt: '$0.10/M', pricingCompletion: '$0.40/M', desc: 'Realtime Multimodal Streaming Model' },
  { id: 'meta-llama/llama-3.3-70b-instruct', name: 'Llama 3.3 70B', provider: 'Meta', region: 'US', contextWindow: '128K', pricingPrompt: '$0.12/M', pricingCompletion: '$0.30/M', desc: 'Meta Flagship 70B Open Source Model' },
  { id: 'meta-llama/llama-3.1-405b-instruct', name: 'Llama 3.1 405B', provider: 'Meta', region: 'US', contextWindow: '128K', pricingPrompt: '$1.79/M', pricingCompletion: '$1.79/M', desc: 'World Largest Open Weights Frontier Model' },
  { id: 'mistralai/mistral-large-2', name: 'Mistral Large 2', provider: 'Mistral', region: 'US', contextWindow: '128K', pricingPrompt: '$2.00/M', pricingCompletion: '$6.00/M', desc: '123B Flagship Open Intelligence' },
  { id: 'cohere/command-r-plus', name: 'Command R+', provider: 'Cohere', region: 'US', contextWindow: '128K', pricingPrompt: '$2.50/M', pricingCompletion: '$10.00/M', desc: 'Optimized for RAG & Enterprise Workflows' },
  { id: 'microsoft/phi-3-medium-128k', name: 'Phi-3 Medium', provider: 'Microsoft', region: 'US', contextWindow: '128K', pricingPrompt: '$0.14/M', pricingCompletion: '$0.14/M', desc: 'Efficient 14B High Quality Small Model' }
];
