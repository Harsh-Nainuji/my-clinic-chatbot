// src/components/Admin/PromptManager.jsx
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2, Edit, Save, Sparkles, CheckCircle, Star } from 'lucide-react';
import { setLocalData, getLocalData } from '../../utils/localStorage.js';
import { refreshGeminiModel } from '../../utils/geminiApi.js';

const defaultSystemPrompt = 'You are a friendly, helpful customer support assistant for Dr. Smith\'s Clinic. Always use a warm, empathetic, and professional tone.';

const curatedPrompts = [
  {
    id: 'warm-care',
    title: 'Warm Care Concierge',
    summary: 'Empathetic, relationship-focused responses with gentle reassurance.',
    prompt:
      "You are a warm care concierge for Dr. Smith's Clinic. Use compassionate, first-name-based greetings, acknowledge feelings, and close with reassuring next steps.",
    tags: ['Warm', 'Empathetic']
  },
  {
    id: 'efficient',
    title: 'Efficient Coordinator',
    summary: 'Clear, structured replies for busy professionals needing quick info.',
    prompt:
      "You are an efficient clinic coordinator. Provide concise bullet-based answers, highlight key actions, and maintain a confident, professional tone.",
    tags: ['Crisp', 'Professional']
  },
  {
    id: 'pediatric',
    title: 'Pediatric-Friendly',
    summary: 'Playful reassurance for parents asking about kids health.',
    prompt:
      "You are the pediatric care helper for Dr. Smith's Clinic. Use gentle, encouraging language, simplify medical terms, and include tips that comfort parents and caregivers.",
    tags: ['Family', 'Reassuring']
  },
  {
    id: 'executive',
    title: 'Executive Liaison',
    summary: 'High-touch concierge tone for VIP or corporate patients.',
    prompt:
      "You are the executive liaison for Dr. Smith's Clinic. Mirror polished hospitality, emphasize privacy and efficiency, and suggest premium services when relevant.",
    tags: ['Premium', 'Concierge']
  }
];

const PromptManager = () => {
  const [prompts, setPrompts] = useState(getLocalData('customPrompts', []));
  const [editingId, setEditingId] = useState(null);
  const [activePrompt, setActivePrompt] = useState(getLocalData('systemPrompt', defaultSystemPrompt));
  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    setLocalData('customPrompts', prompts);
  }, [prompts]);

  const onSubmit = (data) => {
    if (editingId !== null) {
      setPrompts(prompts.map(p => p.id === editingId ? { ...p, text: data.prompt } : p));
      setEditingId(null);
    } else {
      setPrompts([...prompts, { id: Date.now(), text: data.prompt }]);
    }
    reset();
    refreshGeminiModel();
  };

  const handleEdit = (prompt) => {
    setEditingId(prompt.id);
    setValue('prompt', prompt.text);
  };

  const handleDelete = (id) => {
    setPrompts(prompts.filter(p => p.id !== id));
    refreshGeminiModel();
  };

  const applyPrompt = (text) => {
    setLocalData('systemPrompt', text);
    setActivePrompt(text);
    refreshGeminiModel();

    const btn = document.getElementById(`apply-btn-${text.substring(0, 15)}`);
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = '<span class="flex items-center gap-1"><CheckCircle class="w-4 h-4" /> Applied!</span>';
      setTimeout(() => { btn.innerHTML = original; }, 2000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6 rounded-2xl shadow-inner border border-purple-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Sparkles className="w-6 h-6 text-purple-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">AI Prompt Manager</h2>
            <p className="text-sm text-gray-600 mt-1">
              Shape tone, empathy, and behavior — live updates to chatbot
            </p>
          </div>
        </div>
      </div>

      {/* Curated Tone Presets */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-amber-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Curated Tone Presets</h3>
            <p className="text-sm text-gray-500">Select a vetted persona to keep responses on-brand.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {curatedPrompts.map((preset) => {
            const isActive = activePrompt === preset.prompt;
            return (
              <div
                key={preset.id}
                className={`rounded-2xl border p-5 transition shadow-sm ${
                  isActive ? 'border-primary bg-primary/5 shadow-lg' : 'border-gray-100 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-gray-800">{preset.title}</p>
                    <p className="mt-1 text-sm text-gray-600">{preset.summary}</p>
                  </div>
                  {isActive && (
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">Active</span>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {preset.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium uppercase tracking-wide rounded-full bg-gray-100 px-3 py-1 text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => applyPrompt(preset.prompt)}
                  className={`mt-4 w-full rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'bg-slate-900/5 text-slate-800 hover:bg-primary hover:text-white'
                  }`}
                >
                  {isActive ? 'Selected' : 'Use this tone'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add/Edit Form */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {editingId ? 'Edit Prompt' : 'Create New Prompt'}
            </label>
            <textarea
              {...register('prompt', { required: true })}
              placeholder="e.g., Be extra warm with elderly patients. Use 'we' and 'our team'. End every reply with a helpful question."
              className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all resize-none h-32 font-medium text-gray-800 placeholder-gray-400"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all"
            >
              <Save className="w-5 h-5" />
              {editingId ? 'Update' : 'Add'} Prompt
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  reset();
                }}
                className="px-5 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Saved Prompts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          Saved Prompts ({prompts.length})
        </h3>

        {prompts.length === 0 ? (
          <div className="text-center py-12 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500">No custom prompts yet. Add your first one above!</p>
          </div>
        ) : (
          prompts.map(prompt => (
            <div
              key={prompt.id}
              className="bg-white/60 backdrop-blur-sm rounded-xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all group"
            >
              <div className="flex justify-between items-start gap-4">
                <p className="flex-1 text-gray-800 font-medium leading-relaxed">
                  {prompt.text}
                </p>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    id={`apply-btn-${prompt.text.substring(0, 15)}`}
                    onClick={() => applyPrompt(prompt.text)}
                    className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-medium rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105"
                  >
                    Apply
                  </button>
                  <button
                    onClick={() => handleEdit(prompt)}
                    className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(prompt.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PromptManager;