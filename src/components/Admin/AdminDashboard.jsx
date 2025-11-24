import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Settings, FileText, Sparkles, MessageSquare } from 'lucide-react';
import { getLocalData, setLocalData } from '../../utils/localStorage.js';
import PromptManager from './PromptManager.jsx';
import ClinicDataManager from './ClinicDataManager.jsx';
import ServiceManager from './ServiceManager.jsx';
import ChatHistoryViewer from './ChatHistoryViewer.jsx';
import AdminLogin from './AdminLogin.jsx';

const tabs = [
  { id: 'prompt', label: 'Prompt Manager', icon: Settings },
  { id: 'clinic', label: 'Clinic Data', icon: FileText },
  { id: 'services', label: 'Experience Highlights', icon: Sparkles },
  { id: 'history', label: 'Chat History', icon: MessageSquare },
];

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(getLocalData('isAdminLoggedIn', false));
  const [activeTab, setActiveTab] = useState('prompt');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) navigate('/admin');
  }, [isLoggedIn, navigate]);

  const handleLogout = () => {
    setLocalData('isAdminLoggedIn', false);
    setIsLoggedIn(false);
    navigate('/');
  };

  if (!isLoggedIn) return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;

  const ActiveComponent = {
    prompt: PromptManager,
    clinic: ClinicDataManager,
    services: ServiceManager,
    history: ChatHistoryViewer,
  }[activeTab];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-6 flex justify-between items-center border border-gray-100">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Clinic Admin Panel</h1>
            <p className="text-gray-600 mt-1">Manage AI, content, and patient interactions</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-2 mb-6 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center py-3 px-4 rounded-xl transition-all duration-200 ${
                    active
                      ? 'bg-primary text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-6 h-6 mb-1" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;