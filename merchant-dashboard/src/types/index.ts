export interface KpiMetric {
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
}

export type TabId = 'tasks' | 'overview' | 'item-sales' | 'operations' | 'finance-tax' | 'ai-assistant';

export interface Tab {
  id: TabId;
  label: string;
}

export interface PinnedChart {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie' | 'donut';
  data: Record<string, unknown>[];
}

export type DashboardCard =
  | { id: string; kind: 'kpi'; kpi: KpiMetric }
  | { id: string; kind: 'chart'; chart: PinnedChart };

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  chart?: PinnedChart;
  isLoading?: boolean;
}

export interface SalesVelocityPoint {
  time: string;
  sales: number;
}

export interface SalesMixItem {
  name: string;
  value: number;
  color: string;
}

export interface TopItem {
  name: string;
  revenue: number;
  quantity: number;
}

export interface CashflowRow {
  label: string;
  amount: string;
  type: 'inflow' | 'outflow' | 'net';
}

export interface TaxItem {
  name: string;
  amount: number;
  percentage: number;
}

export interface OperationsMetric {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export interface TimeSlot {
  from: string;
  to: string;
}

export interface DaySchedule {
  day: string;
  short: string;
  isOpen: boolean;
  slots: TimeSlot[];
}

export interface ChatResponseData {
  text: string;
  chart?: PinnedChart;
}
