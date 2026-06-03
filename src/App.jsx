import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import RiderApp from './components/RiderApp';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/rider" element={<RiderApp />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
//all rights reserveddddddd by @rudra