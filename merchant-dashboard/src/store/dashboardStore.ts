import { create } from 'zustand';
import type { TabId, PinnedChart, ChatMessage, DashboardCard } from '../types';
import { kpiMetrics, mockAiResponses } from '../data/mockData';

const initialCards: DashboardCard[] = kpiMetrics.map((kpi, i) => ({
  id: `kpi-${i}`,
  kind: 'kpi' as const,
  kpi,
}));

interface DashboardState {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;

  topCards: DashboardCard[];
  addPinnedChart: (chart: PinnedChart) => void;
  removeCard: (id: string) => void;
  reorderCards: (cards: DashboardCard[]) => void;

  chatMessages: ChatMessage[];
  addUserMessage: (content: string) => void;
  isChatLoading: boolean;
}

function getAiResponse(input: string) {
  const lower = input.toLowerCase();
  if (lower.includes('sales') || lower.includes('revenue') || lower.includes('trend') || lower.includes('today')) {
    return mockAiResponses.sales;
  }
  if (lower.includes('item') || lower.includes('top') || lower.includes('selling') || lower.includes('best')) {
    return mockAiResponses.items;
  }
  if (lower.includes('tax') || lower.includes('liability')) {
    return mockAiResponses.tax;
  }
  if (lower.includes('category') || lower.includes('mix') || lower.includes('breakdown')) {
    return mockAiResponses.category;
  }
  if (lower.includes('delivery') || lower.includes('dine') || lower.includes('pick up') || lower.includes('channel')) {
    return mockAiResponses.delivery;
  }
  return mockAiResponses.default;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  activeTab: 'overview',
  setActiveTab: (tab) => set({ activeTab: tab }),

  topCards: initialCards,
  addPinnedChart: (chart) =>
    set((state) => {
      if (state.topCards.some((c) => c.id === chart.id)) return state;
      const card: DashboardCard = { id: chart.id, kind: 'chart', chart };
      return { topCards: [...state.topCards, card] };
    }),
  removeCard: (id) =>
    set((state) => ({ topCards: state.topCards.filter((c) => c.id !== id) })),
  reorderCards: (cards) => set({ topCards: cards }),

  chatMessages: [
    {
      id: 'system-1',
      role: 'ai',
      content: "Intelligence layers synchronized. I'm ready to analyze your sales data across all vectors.",
    },
  ],
  isChatLoading: false,

  addUserMessage: (content) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
    };
    const loadingMsg: ChatMessage = {
      id: `loading-${Date.now()}`,
      role: 'ai',
      content: '',
      isLoading: true,
    };

    set((state) => ({
      chatMessages: [...state.chatMessages, userMsg, loadingMsg],
      isChatLoading: true,
    }));

    setTimeout(() => {
      const response = getAiResponse(content);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'ai',
        content: response.text,
        chart: response.chartType && response.chartData
          ? {
              id: `chart-${Date.now()}`,
              title: response.chartTitle || 'Chart',
              type: response.chartType,
              data: response.chartData,
            }
          : undefined,
      };

      set((state) => ({
        chatMessages: state.chatMessages
          .filter((m) => !m.isLoading)
          .concat(aiMsg),
        isChatLoading: false,
      }));
    }, 1500);
  },
}));
