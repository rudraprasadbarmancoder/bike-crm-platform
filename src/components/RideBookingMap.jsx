import { mockBikes } from '../data/mockData';
import { MapPin } from 'lucide-react';

export default function RideBookingMap({ onBookRide }) {
  return (
    <div className="flex flex-col h-[calc(100vh-200px)] md:h-screen md:w-full">
      <div className="relative flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#ccc" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
          <MapPin size={48} className="opacity-20 mb-2" />
          <p className="text-sm font-medium opacity-40">Map Area</p>
        </div>
      </div>

      <div className="bg-white px-4 py-4 space-y-3 md:hidden">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Pickup Location</label>
          <input
            type="text"
            placeholder="Enter pickup location"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Drop-off Location</label>
          <input
            type="text"
            placeholder="Enter drop-off location"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
          />
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-semibold text-gray-800">Available Bikes</h3>
          <div className="space-y-2">
            {mockBikes.map((bike) => (
              <div
                key={bike.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{bike.image}</span>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{bike.name}</p>
                    <p className="text-xs text-gray-500">{bike.waitTime}</p>
                  </div>
                </div>
                <p className="text-lg font-bold text-gray-900">₹{bike.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onBookRide}
        className="w-full md:hidden py-4 bg-blue-600 text-white font-bold text-lg rounded-t-2xl hover:bg-blue-700 active:bg-blue-800 transition-all duration-300 shadow-lg"
      >
        Book Ride
      </button>
    </div>
  );
}
