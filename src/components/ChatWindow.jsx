import { useState, useRef, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import Message from './Message.jsx';
import ChatInput from './ChatInput.jsx';
import QuickSuggestions from './QuickSuggestions.jsx';
import AppointmentModal from './AppointmentModal.jsx';
import { generateResponse } from '../utils/geminiApi.js';
import { setLocalData, getLocalData } from '../utils/localStorage.js';

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Initial welcome message
  useEffect(() => {
    const welcomeMessage = {
      role: 'model',
      parts: [{ text: "Hello! I'm the friendly support bot for Dr. Smith's Clinic. I can help with questions about our services, hours, appointments, and more. How can I assist you today?" }],
    };
    setMessages([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Save chat history to localStorage when component unmounts (for admin demo)
  useEffect(() => {
    return () => {
      if (messages.length > 1) { // Only save if there's real conversation
        const histories = getLocalData('chatHistories', []);
        const newHistory = {
          id: Date.now(),
          date: new Date().toISOString().split('T')[0],
          messages: messages.map(msg => ({
            role: msg.role,
            text: msg.parts.find(p => p.text)?.text || '[Media]',
          })),
        };
        setLocalData('chatHistories', [...histories, newHistory]);
      }
    };
  }, [messages]);

  const handleSendText = async (text) => {
    const userMessage = { role: 'user', parts: [{ text }] };
    setMessages((prev) => [...prev, userMessage]);

    setIsLoading(true);
    try {
      const responseText = await generateResponse([...messages, userMessage]);
      const botMessage = { role: 'model', parts: [{ text: responseText }] };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage = { role: 'model', parts: [{ text: 'Sorry, something went wrong. Please try again.' }] };
      setMessages((prev) => [...prev, errorMessage]);
    }
    setIsLoading(false);
  };

  const handleBookAppointment = (details) => {
    const bookingText = `I'd like to book an appointment. Details: Name: ${details.name}, Date: ${details.date}, Time: ${details.time}, Reason: ${details.reason}`;
    handleSendText(bookingText);
    setIsModalOpen(false);
  };

  return (
    <div className="relative w-full max-w-xl overflow-hidden rounded-[28px] border border-borderLight bg-subtle shadow-glow">
      <div className="absolute inset-0 opacity-60" style={{ background: 'radial-gradient(circle at 10% 10%, rgba(37,99,235,0.12), transparent 55%), radial-gradient(circle at 90% 15%, rgba(249,115,22,0.14), transparent 50%)' }} />

      <div className="relative flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-borderLight bg-gradient-to-r from-primary via-primary/90 to-primary/80 px-6 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          <span className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-success shadow-soft" />
            Concierge Support Lounge
          </span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-1.5 text-[0.65rem] font-semibold tracking-[0.28em] text-white transition hover:border-white hover:bg-white/40"
          >
            <Calendar className="h-4 w-4 text-white transition group-hover:text-success" />
            Book a Visit
          </button>
        </div>

        {/* Messages Area */}
        <div className="relative h-[28rem] space-y-5 overflow-y-auto bg-gradient-to-b from-[#EEF2FF] via-white to-white px-6 py-6">
          <div className="pointer-events-none absolute inset-x-4 top-0 h-20 rounded-full bg-gradient-to-b from-white via-white/70 to-transparent blur-3xl" />
          {messages.map((msg, index) => (
            <Message key={index} message={msg} />
          ))}
          {isLoading && (
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-3 rounded-full border border-borderLight bg-white px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-secondary shadow-soft">
                <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
                Thinking
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions */}
        <QuickSuggestions onSuggestionClick={handleSendText} />

        {/* Input Area */}
        <div className="border-t border-borderLight bg-white px-6 py-5">
          <ChatInput onSend={handleSendText} disabled={isLoading} />
        </div>

        {/* Appointment Modal */}
        <AppointmentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleBookAppointment}
        />
      </div>
    </div>
  );
};

export default ChatWindow;