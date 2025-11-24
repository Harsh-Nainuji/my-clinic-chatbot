import { useState, useEffect } from 'react';
import { Eye, Download } from 'lucide-react';
import { getLocalData, setLocalData } from '../../utils/localStorage.js';

const ChatHistoryViewer = () => {
  const [histories, setHistories] = useState(getLocalData('chatHistories', []));
  const [selectedHistory, setSelectedHistory] = useState(null);

  useEffect(() => {
    setLocalData('chatHistories', histories);
  }, [histories]);

  // Simulate adding histories (in real, call from ChatWindow on end)
  // For demo, add sample if empty
  if (histories.length === 0) {
    setHistories([
      { id: 1, date: '2025-10-31', messages: [{ role: 'user', text: 'What are hours?' }, { role: 'model', text: '9-5' }] },
      { id: 2, date: '2025-11-01', messages: [{ role: 'user', text: 'Book appointment' }, { role: 'model', text: 'Confirmed' }] },
    ]);
  }

  const handleExport = (history) => {
    const blob = new Blob([JSON.stringify(history.messages, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-${history.id}.json`;
    a.click();
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">View Chat Histories</h2>
      <p className="text-secondary mb-6">Review past patient interactions (simulated for demo). Export for records.</p>
      <div className="space-y-4">
        {histories.map(history => (
          <div key={history.id} className="p-4 bg-gray-50 rounded-md flex justify-between items-center">
            <div>
              <p className="font-medium">Chat #{history.id} - {history.date}</p>
              <p className="text-sm text-secondary">Messages: {history.messages.length}</p>
            </div>
            <div className="flex space-x-2">
              <button onClick={() => setSelectedHistory(history)} className="text-primary"><Eye className="w-5 h-5" /></button>
              <button onClick={() => handleExport(history)} className="text-accent"><Download className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
      </div>
      {selectedHistory && (
        <div className="mt-8 p-4 bg-white border rounded-md">
          <h3 className="text-lg font-semibold mb-4">Chat Details</h3>
          <div className="space-y-2">
            {selectedHistory.messages.map((msg, idx) => (
              <p key={idx} className={msg.role === 'user' ? 'text-right text-primary' : 'text-left'}>{msg.role}: {msg.text}</p>
            ))}
          </div>
          <button onClick={() => setSelectedHistory(null)} className="mt-4 text-secondary">Close</button>
        </div>
      )}
    </div>
  );
};

export default ChatHistoryViewer;