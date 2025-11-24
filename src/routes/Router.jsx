import { Routes, Route } from 'react-router-dom';
import App from '../App.jsx';  // Chatbot page
import AdminDashboard from '../components/Admin/AdminDashboard.jsx';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
};

export default Router;