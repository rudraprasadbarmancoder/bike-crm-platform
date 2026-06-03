export default function StatCard({ icon: Icon, label, value, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    red: 'bg-red-50 text-red-600 border-red-200',
  };

  return (
    <div className={`${colorClasses[color]} border rounded-xl p-4 md:p-6 transition-all duration-300 hover:shadow-lg`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs md:text-sm font-medium text-gray-600 mb-1">{label}</p>
          <p className="text-2xl md:text-3xl font-bold text-slate-900">{value}</p>
        </div>
        <Icon size={32} className="opacity-80" />
      </div>
    </div>
  );
}
