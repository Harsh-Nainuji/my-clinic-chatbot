// src/components/Admin/ExperienceHighlightsManager.jsx
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Sparkles, Trash2, Edit, Save, Users } from 'lucide-react';

import { setLocalData, getLocalData } from '../../utils/localStorage.js';
import { updateClinicContext } from '../../data/clinicData.js';
import { refreshGeminiModel } from '../../utils/geminiApi.js';

const ExperienceHighlightsManager = () => {
  const [highlights, setHighlights] = useState(getLocalData('experienceHighlights', []));
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    setLocalData('experienceHighlights', highlights);

    const currentContext = getLocalData('clinicContext', '');
    const baseSegment = currentContext
      .split('\n\nExperience Highlights:')[0]
      .split('\n\nServices Offered:')[0]
      .trimEnd();

    const highlightsText =
      highlights.length === 0
        ? 'No highlights listed yet.'
        : highlights
            .map(h => `- ${h.headline}${h.audience ? ` (${h.audience})` : ''}: ${h.story}`)
            .join('\n');

    const newContext = `${baseSegment}\n\nExperience Highlights:\n${highlightsText}`;
    updateClinicContext(newContext);
    refreshGeminiModel();
  }, [highlights]);

  const onSubmit = (data) => {
    if (editingId !== null) {
      setHighlights(highlights.map(h => (h.id === editingId ? { ...h, ...data } : h)));
      setEditingId(null);
    } else {
      setHighlights([...highlights, { id: Date.now(), ...data }]);
    }
    reset();
  };

  const handleEdit = (highlight) => {
    setEditingId(highlight.id);
    setValue('headline', highlight.headline);
    setValue('audience', highlight.audience);
    setValue('story', highlight.story);
  };

  const handleDelete = (id) => {
    setHighlights(highlights.filter(h => h.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 via-slate-50 to-emerald-50 p-6 rounded-2xl shadow-inner border border-blue-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Sparkles className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Experience Highlights</h2>
            <p className="text-sm text-gray-600 mt-1">
              Capture signature touches patients should feel — synced with the AI narrative
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              {...register('headline', { required: true })}
              placeholder="Headline (e.g. Seamless Arrival Ritual)"
              className="p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
            <input
              {...register('audience')}
              placeholder="Audience or scenario (optional)"
              className="p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
          <textarea
            {...register('story', { required: true })}
            placeholder="Describe what makes this touchpoint special — include tone, steps, or promises."
            className="p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 min-h-[120px]"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all"
            >
              <Save className="w-5 h-5" />
              {editingId ? 'Update Highlight' : 'Add Highlight'}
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

      {/* Highlights List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-500" />
          Live Experience Moments ({highlights.length})
        </h3>

        {highlights.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-500">No highlights yet. Use the form above to add your first signature touchpoint.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {highlights.map((highlight) => (
              <div
                key={highlight.id}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-gray-900">{highlight.headline}</p>
                    {highlight.audience && (
                      <p className="text-sm font-medium text-blue-500 mt-0.5">{highlight.audience}</p>
                    )}
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={() => handleEdit(highlight)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(highlight.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{highlight.story}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceHighlightsManager;