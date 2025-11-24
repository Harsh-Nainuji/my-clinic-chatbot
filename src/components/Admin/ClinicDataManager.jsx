// src/components/Admin/ClinicDataManager.jsx
import { useForm } from 'react-hook-form';
import { Save, FileText, RefreshCw } from 'lucide-react';
import { updateClinicContext, getClinicContext } from '../../data/clinicData.js';
import { refreshGeminiModel } from '../../utils/geminiApi.js';

const ClinicDataManager = () => {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { context: getClinicContext() },
  });

  const onSubmit = (data) => {
    updateClinicContext(data.context);
    refreshGeminiModel(); // Critical: Rebuild model with new data
    alert('Clinic information updated and AI refreshed!');
    reset({ context: data.context });
  };

  const handleReset = () => {
    const defaultContext = `
Dr. Smith's Clinic is a modern family doctor's office specializing in general healthcare, preventive medicine, and minor treatments.

Contact Info:
- Address: 123 Health St, Wellness City, CA 90210
- Phone: (555) 123-4567
- Email: info@drsmithclinic.com

Opening Hours:
- Monday to Friday: 9:00 AM - 5:00 PM
- Saturday: 10:00 AM - 2:00 PM
- Sunday: Closed
`.trim();

    reset({ context: defaultContext });
    updateClinicContext(defaultContext);
    refreshGeminiModel();
    alert('Reset to default clinic data');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 p-6 rounded-2xl shadow-inner border border-teal-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-100 rounded-lg">
            <FileText className="w-6 h-6 text-emerald-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Clinic Information</h2>
            <p className="text-sm text-gray-600 mt-1">
              Edit hours, services, rules — instantly updates the AI
            </p>
          </div>
        </div>
      </div>

      {/* Editor Card */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Full Clinic Context (AI Knowledge Base)
            </label>
            <textarea
              {...register('context', { required: true })}
              className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none h-96 font-mono text-sm text-gray-800 placeholder-gray-400"
              placeholder="Paste or edit your clinic details here..."
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all"
            >
              <Save className="w-5 h-5" />
              Save & Update AI
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-2 bg-amber-100 text-amber-700 px-5 py-3 rounded-xl font-medium hover:bg-amber-200 transition"
            >
              <RefreshCw className="w-5 h-5" />
              Reset to Default
            </button>
          </div>
        </form>
      </div>

      {/* Info Tip */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
        <strong>Pro Tip:</strong> After saving, ask the chatbot: <em>"What are your opening hours?"</em> — it will answer directly from this text.
      </div>
    </div>
  );
};

export default ClinicDataManager;