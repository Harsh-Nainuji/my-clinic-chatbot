import { useState } from 'react';
import { X } from 'lucide-react';

const AppointmentModal = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, date, time, reason });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-borderLight bg-subtle/90 p-8 shadow-glow">
        <div className="absolute inset-0 opacity-50" style={{ background: 'radial-gradient(circle at top right, rgba(124,58,237,0.5), transparent 60%)' }} />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-secondary">Reserve a visit</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Book Appointment</h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/10 p-2 text-white transition hover:border-success/60 hover:bg-success/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder-secondary/80 shadow-soft transition focus:border-primary/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
              required
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder-secondary/80 shadow-soft transition focus:border-primary/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
                required
              />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder-secondary/80 shadow-soft transition focus:border-primary/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
                required
              />
            </div>
            <textarea
              placeholder="Reason for Appointment"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder-secondary/80 shadow-soft transition focus:border-primary/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
              rows="4"
              required
            />
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-primary via-primary/80 to-success/80 px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-soft transition hover:scale-[1.02]"
            >
              Submit Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;