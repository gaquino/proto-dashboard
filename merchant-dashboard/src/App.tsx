import { useDashboardStore } from './store/dashboardStore';
import Header from './components/layout/Header';
import KpiBar from './components/kpi/KpiBar';
import TabBar from './components/tabs/TabBar';
import TasksTab from './components/tabs/TasksTab';
import OverviewTab from './components/tabs/OverviewTab';
import ItemSalesTab from './components/tabs/ItemSalesTab';
import OperationsTab from './components/tabs/OperationsTab';
import FinanceTaxTab from './components/tabs/FinanceTaxTab';
import AiChat from './components/chat/AiChat';
import { Lock, ArrowRight } from 'lucide-react';

function App() {
  const activeTab = useDashboardStore((s) => s.activeTab);
  const setupComplete = useDashboardStore((s) => s.setupComplete);
  const setActiveTab = useDashboardStore((s) => s.setActiveTab);

  const renderTab = () => {
    switch (activeTab) {
      case 'tasks': return <TasksTab />;
      case 'overview': return <OverviewTab />;
      case 'item-sales': return <ItemSalesTab />;
      case 'operations': return <OperationsTab />;
      case 'finance-tax': return <FinanceTaxTab />;
      case 'ai-assistant': return <AiChat />;
    }
  };

  const isChat = activeTab === 'ai-assistant';
  const isTasksTab = activeTab === 'tasks';
  const showPreview = !setupComplete && !isTasksTab;

  return (
    <div className="h-screen flex flex-col bg-surface overflow-hidden">
      <Header />
      <KpiBar />
      <TabBar />
      <main className={`${isChat ? 'flex-1 min-h-0 p-6' : 'p-6 overflow-y-auto flex-1'} relative`}>
        {showPreview ? (
          <>
            {/* Greyed-out content — visible but disabled */}
            <div className="grayscale opacity-40 pointer-events-none select-none">
              {renderTab()}
            </div>

            {/* Floating CTA overlay */}
            <div className="absolute inset-0 flex items-start justify-center pt-32 z-20">
              <div
                className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-sm text-center"
                style={{ animation: 'modal-content-in 0.4s ease-out' }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 mb-4">
                  <Lock size={22} className="text-emerald-600" />
                </div>
                <h3 className="text-lg font-display font-bold text-gray-900 mb-2">
                  Complete your setup first
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">
                  Finish the required setup tasks to unlock real-time sales data, analytics, and all dashboard features.
                </p>
                <button
                  onClick={() => setActiveTab('tasks')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold text-sm hover:bg-emerald-700 transition-colors"
                >
                  Go to Setup <ArrowRight size={15} />
                </button>
                <p className="text-[11px] text-gray-400 mt-3">
                  This is a preview of what your dashboard will look like
                </p>
              </div>
            </div>
          </>
        ) : (
          renderTab()
        )}
      </main>
    </div>
  );
}

export default App;
