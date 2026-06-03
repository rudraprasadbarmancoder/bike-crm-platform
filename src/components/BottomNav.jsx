import { Home, Zap, Wallet, User } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'rides', label: 'Rides', icon: Zap },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-slate-900 md:hidden z-50">
      <div className="flex justify-around items-center h-20">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
                activeTab === tab.id
                  ? 'text-yellow-400 bg-slate-50'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              aria-label={tab.label}
            >
              <Icon size={24} strokeWidth={1.5} />
              <span className="text-xs mt-1 font-semibold">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
