import ChatWindow from './components/ChatWindow.jsx';

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-bgLight via-white to-sky-50 px-4 py-12 text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(37,99,235,0.18),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(249,115,22,0.12),transparent_55%)]" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-10">
        <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-borderLight bg-white p-10 text-center shadow-glow">
          <div className="absolute inset-0 opacity-60" style={{ background: 'radial-gradient(circle at top, rgba(59,130,246,0.12), transparent 55%)' }} />
          <div className="relative">
            <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-primary/80">
              Premium Healthcare Concierge
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
              Dr. Smith's Clinic Virtual Care Assistant
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-secondary">
              Experience a concierge-style chatbot that understands your clinic inside-out. Instantly surface services, pricing, availability, and tailored care guidance for every patient touchpoint.
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-secondary/70">
              Disclaimer · This is a demo experience and can be fully customized for your clinic or healthcare brand.
            </p>
          </div>
        </div>

        <ChatWindow />
      </div>
    </div>
  );
}

export default App;