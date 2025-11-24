import { useState } from 'react';

const ChatInput = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-3">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask anything about the clinic..."
        className="flex-1 rounded-2xl border border-borderLight bg-white px-5 py-3 text-sm text-gray-900 placeholder-secondary/70 shadow-soft transition focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50"
        disabled={disabled}
      />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary via-primary/80 to-success/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-glow transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
        disabled={disabled || !input.trim()}
      >
        Send
      </button>
    </form>
  );
};

export default ChatInput;