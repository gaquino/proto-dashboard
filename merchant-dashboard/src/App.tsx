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

function App() {
  const activeTab = useDashboardStore((s) => s.activeTab);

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

  return (
    <div className="h-screen flex flex-col bg-surface overflow-hidden">
      <Header />
      <KpiBar />
      <TabBar />
      <main className={`${isChat ? 'flex-1 min-h-0 p-6' : 'p-6 overflow-y-auto flex-1'}`}>
        {renderTab()}
      </main>
    </div>
  );
}

export default App;
