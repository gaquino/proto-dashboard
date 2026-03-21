import type { ChatMessage as ChatMessageType } from '../../types';
import { Bot, User, Loader2 } from 'lucide-react';

interface Props {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: Props) {
  if (message.isLoading) {
    return (
      <div className="flex items-start gap-3">
        <div className="p-2 bg-purple/10 rounded-lg flex-shrink-0">
          <Bot size={16} className="text-purple" />
        </div>
        <div className="bg-gray-100 rounded-xl px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
          <Loader2 size={14} className="animate-spin" />
          Analyzing data...
        </div>
      </div>
    );
  }

  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`p-2 rounded-lg flex-shrink-0 ${isUser ? 'bg-emerald-50' : 'bg-purple/10'}`}>
        {isUser ? <User size={16} className="text-emerald-600" /> : <Bot size={16} className="text-purple" />}
      </div>
      <div className={`rounded-xl px-4 py-3 text-sm max-w-[80%] ${
        isUser ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700'
      }`}>
        {message.content}
      </div>
    </div>
  );
}
