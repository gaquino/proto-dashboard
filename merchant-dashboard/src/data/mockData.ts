import type { KpiMetric, Tab, SalesVelocityPoint, SalesMixItem, TopItem, CashflowRow, TaxItem } from '../types';

export const kpiMetrics: KpiMetric[] = [
  { label: 'Gross Sales', value: '$620.62', change: '+12.3%', changeType: 'positive' },
  { label: 'Net Sales', value: '$600.62', change: '+11.8%', changeType: 'positive' },
  { label: 'Discounts', value: '$20.00', change: '-5.2%', changeType: 'negative' },
  { label: 'Refunds', value: '$0.00', changeType: 'neutral' },
  { label: 'Taxes', value: '$49.65', change: '+8.1%', changeType: 'positive' },
  { label: 'Avg Order', value: '$30.03', change: '+3.4%', changeType: 'positive' },
  { label: 'Disputes', value: '3', change: '+2', changeType: 'negative' },
];

export const tabs: Tab[] = [
  { id: 'tasks', label: 'Tasks' },
  { id: 'overview', label: 'Overview' },
  { id: 'item-sales', label: 'Item Sales' },
  { id: 'operations', label: 'Operations' },
  { id: 'finance-tax', label: 'Finance & Tax' },
  { id: 'ai-assistant', label: 'AI Assistant' },
];

export const salesVelocityData: SalesVelocityPoint[] = [
  { time: '9 AM', sales: 45 },
  { time: '10 AM', sales: 82 },
  { time: '11 AM', sales: 125 },
  { time: '12 PM', sales: 210 },
  { time: '1 PM', sales: 185 },
  { time: '2 PM', sales: 150 },
  { time: '3 PM', sales: 130 },
  { time: '4 PM', sales: 165 },
  { time: '5 PM', sales: 195 },
  { time: '6 PM', sales: 220 },
  { time: '7 PM', sales: 175 },
  { time: '8 PM', sales: 120 },
];

export const salesMixData: SalesMixItem[] = [
  { name: 'Beverage', value: 45, color: '#10B981' },
  { name: 'Food', value: 30, color: '#3B82F6' },
  { name: 'Retail', value: 15, color: '#F59E0B' },
  { name: 'Other', value: 10, color: '#8B5CF6' },
];

export const topItemsData: TopItem[] = [
  { name: 'Iced Latte', revenue: 125.50, quantity: 42 },
  { name: 'Cappuccino', revenue: 98.75, quantity: 35 },
  { name: 'Croissant', revenue: 87.20, quantity: 29 },
  { name: 'Avocado Toast', revenue: 76.80, quantity: 16 },
  { name: 'Cold Brew', revenue: 65.40, quantity: 28 },
  { name: 'Blueberry Muffin', revenue: 54.00, quantity: 18 },
  { name: 'Espresso', revenue: 48.30, quantity: 23 },
  { name: 'Green Smoothie', revenue: 42.60, quantity: 12 },
];

export const revenueClassData: SalesMixItem[] = [
  { name: 'Beverage', value: 380, color: '#10B981' },
  { name: 'Food', value: 218, color: '#3B82F6' },
  { name: 'Retail', value: 22.62, color: '#F59E0B' },
  { name: 'Unclassed', value: 0, color: '#9CA3AF' },
];

export const cashflowData: CashflowRow[] = [
  { label: 'Cash Inflow', amount: '$620.62', type: 'inflow' },
  { label: 'Tax Liability', amount: '-$49.65', type: 'outflow' },
  { label: 'Discounts Given', amount: '-$20.00', type: 'outflow' },
  { label: 'Net Revenue', amount: '$550.97', type: 'net' },
];

export const distributionData = [
  { name: 'Dine-In', value: 55, color: '#10B981' },
  { name: 'Delivery', value: 30, color: '#3B82F6' },
  { name: 'Pick Up', value: 15, color: '#F59E0B' },
];

export const taxData: TaxItem[] = [
  { name: 'Sales Tax', amount: 34.75, percentage: 70 },
  { name: 'State Tax', amount: 14.89, percentage: 30 },
];

export const suggestedQuestions = [
  'What is highest selling item last week?',
  'Show me today\'s sales trend',
  'Compare revenue by category',
  'What\'s my tax liability this month?',
  'How does delivery vs dine-in compare?',
];

export const mockAiResponses: Record<string, { text: string; chartType?: 'line' | 'bar' | 'pie' | 'donut'; chartTitle?: string; chartData?: Record<string, unknown>[] }> = {
  sales: {
    text: 'Here\'s your sales trend for today. You had a strong lunch rush peaking at $220 around 6 PM, with steady morning growth starting at 9 AM.',
    chartType: 'line',
    chartTitle: 'Today\'s Sales Trend',
    chartData: salesVelocityData.map(d => ({ ...d })),
  },
  items: {
    text: 'Your top selling items by revenue show Iced Latte leading at $125.50, followed by Cappuccino at $98.75. Beverages dominate your sales mix.',
    chartType: 'bar',
    chartTitle: 'Top Items by Revenue',
    chartData: topItemsData.slice(0, 5).map(d => ({ ...d })),
  },
  tax: {
    text: 'Your total tax collected today is $49.65. Sales Tax accounts for 70% ($34.75) and State Tax makes up 30% ($14.89).',
  },
  category: {
    text: 'Revenue breakdown by category: Beverages lead at 45%, followed by Food at 30%, Retail at 15%, and Other at 10%.',
    chartType: 'donut',
    chartTitle: 'Revenue by Category',
    chartData: salesMixData.map(d => ({ ...d })),
  },
  delivery: {
    text: 'Dine-in orders represent 55% of your sales, delivery accounts for 30%, and pick-up is 15%. Dine-in continues to be your strongest channel.',
    chartType: 'pie',
    chartTitle: 'Order Distribution',
    chartData: distributionData.map(d => ({ ...d })),
  },
  default: {
    text: 'Based on your current data, your business is performing well with a 12.3% increase in gross sales. Your average order value of $30.03 is up 3.4% from last period. I recommend focusing on your top-performing items like Iced Latte and Cappuccino to maximize revenue.',
  },
};
