import { suggestedQuestions } from '../../data/mockData';
import { useDashboardStore } from '../../store/dashboardStore';

export default function SuggestedQuestions() {
  const addUserMessage = useDashboardStore((s) => s.addUserMessage);
  const isChatLoading = useDashboardStore((s) => s.isChatLoading);

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-gray-500 font-medium">Suggested</p>
      {suggestedQuestions.map((q) => (
        <button
          key={q}
          onClick={() => !isChatLoading && addUserMessage(q)}
          disabled={isChatLoading}
          className="text-left text-xs px-3 py-2 bg-purple/10 text-purple rounded-lg hover:bg-purple/20 transition-colors disabled:opacity-50"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
