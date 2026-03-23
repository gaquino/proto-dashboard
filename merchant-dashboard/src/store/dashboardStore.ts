import { create } from 'zustand';
import type { TabId, PinnedChart, ChatMessage, DashboardCard, KpiMetric, ChatResponseData } from '../types';
import { api } from '../api';

interface DashboardState {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;

  setupComplete: boolean;
  setSetupComplete: (done: boolean) => void;

  topCards: DashboardCard[];
  addPinnedChart: (chart: PinnedChart) => void;
  removeCard: (id: string) => void;
  reorderCards: (cards: DashboardCard[]) => void;
  fetchKpis: () => void;

  chatMessages: ChatMessage[];
  addUserMessage: (content: string) => void;
  isChatLoading: boolean;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  activeTab: 'overview',
  setActiveTab: (tab) => set({ activeTab: tab }),

  setupComplete: false,
  setSetupComplete: (done) => set({ setupComplete: done }),

  topCards: [],
  fetchKpis: () => {
    api<KpiMetric[]>('/api/kpis').then((metrics) => {
      const cards: DashboardCard[] = metrics.map((kpi, i) => ({
        id: `kpi-${i}`,
        kind: 'kpi' as const,
        kpi,
      }));
      set((state) => {
        const nonKpi = state.topCards.filter((c) => c.kind !== 'kpi');
        return { topCards: [...cards, ...nonKpi] };
      });
    });
  },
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

    api<ChatResponseData>('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message: content }),
    }).then((response) => {
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'ai',
        content: response.text,
        chart: response.chart ?? undefined,
      };

      set((state) => ({
        chatMessages: state.chatMessages
          .filter((m) => !m.isLoading)
          .concat(aiMsg),
        isChatLoading: false,
      }));
    }).catch(() => {
      set((state) => ({
        chatMessages: state.chatMessages
          .filter((m) => !m.isLoading)
          .concat({
            id: `ai-${Date.now()}`,
            role: 'ai',
            content: 'Sorry, something went wrong. Please try again.',
          }),
        isChatLoading: false,
      }));
    });
  },
}));
