import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from './StatCard';
import { TrendingUp, Users, DollarSign, AlertCircle, Menu, X, LogOut } from 'lucide-react';
import { mockStats, mockRides } from '../data/mockData';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getMenuItemClass = (id) => {
    return `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
      activeMenu === id
        ? 'bg-yellow-400 text-slate-900 font-semibold'
        : 'text-gray-300 hover:bg-slate-700 hover:text-white'
    }`;
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'rides', label: 'Rides', icon: '🏍️' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const filteredRides = filterStatus === 'All' 
    ? mockRides 
    : mockRides.filter(ride => ride.status === filterStatus);

  const renderDashboard = () => {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-600 text-sm md:text-base">Real-time monitoring of bike-hailing operations</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCard
            icon={TrendingUp}
            label="Total Rides"
            value={mockStats.totalRidesToday}
            color="blue"
          />
          <StatCard
            icon={Users}
            label="Active Riders"
            value={mockStats.activeRiders}
            color="green"
          />
          <StatCard
            icon={DollarSign}
            label="Revenue"
            value={mockStats.revenue}
            color="purple"
          />
          <StatCard
            icon={AlertCircle}
            label="Issues"
            value={mockStats.issues}
            color="red"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center space-x-2">
                <span>🗺️</span>
                <span>Live Active Rides</span>
              </h3>
            </div>
            <div className="w-full h-64 bg-gradient-to-br from-slate-100 to-slate-200">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=88.35,22.55,88.45,22.65&layer=mapnik"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-6 shadow-sm border border-gray-200 h-fit">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-sm text-slate-600">On Duty</span>
                <span className="text-lg font-bold text-green-600">245</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-sm text-slate-600">On Ride</span>
                <span className="text-lg font-bold text-blue-600">89</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-sm text-slate-600">Off Duty</span>
                <span className="text-lg font-bold text-orange-600">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Avg Rating</span>
                <span className="text-lg font-bold text-yellow-600">4.7★</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
          <div className="p-4 md:p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Rides</h3>
            <div className="flex flex-wrap gap-2">
              {['All', 'Completed', 'In Progress', 'Cancelled'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filterStatus === status
                      ? 'bg-yellow-400 text-slate-900'
                      : 'bg-gray-100 text-slate-700 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Customer
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Driver
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Route
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRides.map((ride) => (
                  <tr key={ride.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-xs md:text-sm font-medium text-slate-900">{ride.customerName}</p>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-900">{ride.driver}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-900">{ride.route}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ride.status)}`}>
                        {ride.status}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm font-semibold text-slate-900">{ride.amount}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-600">{ride.timestamp}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderUsers = () => {
    const users = [
      { id: 1, name: 'Arjun Kumar', email: 'arjun@email.com', phone: '9876543210', rides: 45, rating: 4.8 },
      { id: 2, name: 'Priya Desai', email: 'priya@email.com', phone: '9876543211', rides: 32, rating: 4.9 },
      { id: 3, name: 'Vikram Patel', email: 'vikram@email.com', phone: '9876543212', rides: 78, rating: 4.7 },
    ];

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Users</h1>
          <p className="text-slate-600 text-sm md:text-base">Manage rider profiles and ratings</p>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Name
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Email
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Phone
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Rides
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Rating
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm font-medium text-slate-900">{user.name}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-600">{user.email}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-900">{user.phone}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm font-semibold text-slate-900">{user.rides}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                        ⭐ {user.rating}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderRides = () => {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">All Rides</h1>
          <p className="text-slate-600 text-sm md:text-base">Complete ride management system</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="mb-4 flex flex-wrap gap-2">
            {['All', 'Completed', 'In Progress', 'Cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filterStatus === status
                    ? 'bg-yellow-400 text-slate-900'
                    : 'bg-gray-100 text-slate-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Customer
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Driver
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Route
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRides.map((ride) => (
                  <tr key={ride.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm font-medium text-slate-900">{ride.customerName}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-900">{ride.driver}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-900">{ride.route}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ride.status)}`}>
                        {ride.status}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm font-semibold text-slate-900">{ride.amount}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <p className="text-xs md:text-sm text-slate-600">{ride.timestamp}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderSettings = () => {
    return (
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Settings</h1>
          <p className="text-slate-600 text-sm md:text-base">Manage system configuration</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">System Name</label>
            <input
              type="text"
              defaultValue="BikeHub CRM"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Support Email</label>
            <input
              type="email"
              defaultValue="support@bikehub.com"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
            />
          </div>

          <div className="border-t border-gray-200 pt-6">
            <button className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-2 rounded-lg transition-all">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  };

  const contentMap = {
    dashboard: renderDashboard,
    users: renderUsers,
    rides: renderRides,
    settings: renderSettings,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen flex-col md:flex-row">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden fixed top-4 left-4 z-50 bg-slate-900 text-white p-2 rounded-lg"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <aside
          className={`fixed md:relative inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:translate-x-0 flex flex-col`}
        >
          <div className="flex items-center justify-center h-16 border-b border-slate-700 px-4">
            <h1 className="text-lg md:text-xl font-bold flex items-center space-x-2">
              <span>🏍️</span>
              <span>BikeHub</span>
            </h1>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMenu(item.id);
                  setSidebarOpen(false);
                }}
                className={getMenuItemClass(item.id)}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="px-4 py-6 border-t border-slate-700">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-4 py-3 rounded-lg text-gray-300 hover:bg-slate-700 transition-all duration-300"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 overflow-auto md:pt-0 pt-16">
          <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {contentMap[activeMenu]()}
          </div>
        </main>
      </div>
    </div>
  );
}
//all rights reserveddddddd by @rudra