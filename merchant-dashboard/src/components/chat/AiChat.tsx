import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { useDashboardStore } from '../../store/dashboardStore';
import ChatMessage from './ChatMessage';
import ChatChartCard from './ChatChartCard';
import SuggestedQuestions from './SuggestedQuestions';

export default function AiChat() {
  const [input, setInput] = useState('');
  const chatMessages = useDashboardStore((s) => s.chatMessages);
  const addUserMessage = useDashboardStore((s) => s.addUserMessage);
  const isChatLoading = useDashboardStore((s) => s.isChatLoading);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isChatLoading) return;
    addUserMessage(trimmed);
    setInput('');
  };

  return (
    <div className="flex gap-4 h-full min-h-0">
      {/* Chat area */}
      <div className="flex-1 flex flex-col bg-white rounded-xl border border-gray-200">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg) => (
            <div key={msg.id}>
              <ChatMessage message={msg} />
              {msg.chart && (
                <div className="ml-11">
                  <ChatChartCard chart={msg.chart} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about sales trends, tax liability, or peer benchmarks..."
              className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-purple focus:ring-1 focus:ring-purple"
              disabled={isChatLoading}
            />
            <button
              onClick={handleSend}
              disabled={isChatLoading || !input.trim()}
              className="p-2.5 bg-purple text-white rounded-lg hover:bg-purple-light transition-colors disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Suggested questions sidebar */}
      <div className="w-56 flex-shrink-0 hidden lg:block">
        <SuggestedQuestions />
      </div>
    </div>
  );
}
