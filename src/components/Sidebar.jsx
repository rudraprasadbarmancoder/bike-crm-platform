import { LayoutDashboard, Users, Zap, Settings } from 'lucide-react';

export default function Sidebar({ activeMenu, setActiveMenu }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'rides', label: 'Rides', icon: Zap },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 md:bg-gray-900 md:text-white">
      <div className="flex items-center justify-center h-16 border-b border-gray-700">
        <h1 className="text-xl font-bold">BikeHub CRM</h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                activeMenu === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-6 border-t border-gray-700">
        <button className="w-full flex items-center space-x-2 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-all duration-300">
          <span className="text-2xl">👤</span>
          <div className="text-left">
            <p className="font-medium text-sm">Admin User</p>
            <p className="text-xs text-gray-400">admin@bikehub.com</p>
          </div>
        </button>
      </div>
    </aside>
  );
}
