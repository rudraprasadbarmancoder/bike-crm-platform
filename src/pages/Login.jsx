import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Zap, LogIn } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (role) => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('userRole', role);
      navigate(`/${role}`);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-yellow-400 p-3 rounded-xl">
              <Zap size={32} className="text-slate-900" strokeWidth={2.5} />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white text-center mb-2">BikeHub</h1>
          <p className="text-slate-400 text-center mb-8">Premium Bike Hailing Platform</p>

          <div className="space-y-4">
            <button
              onClick={() => handleLogin('rider')}
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-yellow-300 text-slate-900 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
            >
              <LogIn size={20} strokeWidth={2.5} />
              <span>Login as Rider</span>
            </button>

            <button
              onClick={() => handleLogin('admin')}
              disabled={loading}
              className="w-full bg-slate-700 hover:bg-slate-600 disabled:bg-slate-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
            >
              <LogIn size={20} strokeWidth={2.5} />
              <span>Login as Admin</span>
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-700 space-y-3 text-sm text-slate-400">
            <p>Demo Credentials:</p>
            <div className="bg-slate-900 rounded-lg p-4 space-y-2">
              <div>
                <span className="text-yellow-400 font-semibold">Rider:</span> Click the yellow button
              </div>
              <div>
                <span className="text-yellow-400 font-semibold">Admin:</span> Click the slate button
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-xs mt-6">© 2024 BikeHub. All rights reserved.</p>
      </div>
    </div>
  );
}
