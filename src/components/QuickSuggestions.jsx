const QuickSuggestions = ({ onSuggestionClick }) => {
  const suggestions = [
    "What are your opening hours?",
    "How do I book an appointment?",
    "What services do you offer?",
    "Tell me about pricing.",
    "Do you accept insurance?"
  ];

  return (
    <div className="border-t border-borderLight bg-white/5 px-6 py-5 backdrop-blur">
      <div className="flex flex-wrap gap-3">
        {suggestions.map((sugg, idx) => (
          <button
            key={idx}
            onClick={() => onSuggestionClick(sugg)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-secondary transition hover:border-success/60 hover:bg-green-800/25 hover:text-black"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-secondary transition group-hover:bg-success" />
            <span className="tracking-[0.18em]">{sugg}</span>
            <span className="text-secondary/50 transition group-hover:text-success">›</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickSuggestions;