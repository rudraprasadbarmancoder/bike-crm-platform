import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from './BottomNav';
import { mockRides } from '../data/mockData';
import { MapPin, Navigation, LogOut, Star } from 'lucide-react';

export default function RiderApp() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [fare, setFare] = useState('Calculating...');
  const [bookingState, setBookingState] = useState('idle');
  const [driverInfo, setDriverInfo] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const calculateFare = (pickup, dropoff) => {
    if (pickup && dropoff) {
      const basePrice = 45;
      const distance = Math.floor(Math.random() * 50) + 5;
      const calculated = basePrice + distance * 8;
      setTimeout(() => setFare(`₹${calculated}.00`), 800);
    }
  };

  const handleLocationChange = (field, value) => {
    if (field === 'pickup') {
      setPickupLocation(value);
    } else {
      setDropoffLocation(value);
    }
    if (field === 'dropoff' && pickupLocation && value) {
      calculateFare(pickupLocation, value);
    }
  };

  const handleBookRide = () => {
    if (!pickupLocation || !dropoffLocation) {
      alert('Please enter both locations');
      return;
    }
    setBookingState('finding');
    setTimeout(() => {
      const drivers = [
        { name: 'Arjun Kumar', rating: 4.9, vehicle: 'Moto Lite', plate: 'KL-01-AB-1234' },
        { name: 'Rajeev Singh', rating: 4.8, vehicle: 'Moto Premium', plate: 'KL-01-AB-5678' },
      ];
      const randomDriver = drivers[Math.floor(Math.random() * drivers.length)];
      setDriverInfo(randomDriver);
      setBookingState('found');
    }, 3000);
  };

  const resetBooking = () => {
    setBookingState('idle');
    setPickupLocation('');
    setDropoffLocation('');
    setFare('Calculating...');
    setDriverInfo(null);
  };

  const renderHome = () => {
    return (
      <div className="flex flex-col h-screen md:h-[calc(100vh-64px)] md:flex-row">
        <div className="relative flex-1 w-full md:w-2/3 order-2 md:order-1">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=88.35,22.55,88.45,22.65&layer=mapnik"
            className="w-full h-40 md:h-full border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="w-full md:w-1/3 order-1 md:order-2 bg-white md:bg-gray-50 md:border-l md:border-gray-200">
          {bookingState === 'idle' && (
            <div className="flex flex-col h-full">
              <div className="px-4 md:px-6 py-4 md:py-6 border-b md:border-b-0 bg-white">
                <h2 className="text-lg md:text-2xl font-bold text-slate-900 mb-4">Book a Ride</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-slate-700 mb-2">Pickup Location</label>
                    <div className="flex items-center border border-slate-200 rounded-lg px-3 py-2 md:py-3 focus-within:ring-2 focus-within:ring-yellow-400 focus-within:border-yellow-400 transition-all">
                      <MapPin size={18} className="text-yellow-400 mr-2 flex-shrink-0" />
                      <input
                        type="text"
                        placeholder="Enter pickup location"
                        value={pickupLocation}
                        onChange={(e) => handleLocationChange('pickup', e.target.value)}
                        className="w-full text-sm md:text-base bg-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-slate-700 mb-2">Drop-off Location</label>
                    <div className="flex items-center border border-slate-200 rounded-lg px-3 py-2 md:py-3 focus-within:ring-2 focus-within:ring-yellow-400 focus-within:border-yellow-400 transition-all">
                      <Navigation size={18} className="text-yellow-400 mr-2 flex-shrink-0" />
                      <input
                        type="text"
                        placeholder="Enter drop-off location"
                        value={dropoffLocation}
                        onChange={(e) => handleLocationChange('dropoff', e.target.value)}
                        className="w-full text-sm md:text-base bg-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-lg p-4">
                    <p className="text-xs md:text-sm font-medium text-slate-300 mb-1">Estimated Fare</p>
                    <p className="text-2xl md:text-3xl font-bold">{fare}</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 hidden md:block px-6 py-6 space-y-4">
                <h3 className="text-sm font-semibold text-slate-700">Popular Locations</h3>
                <div className="space-y-2">
                  {['Salt Lake Sector V', 'Park Street', 'Howrah Station', 'New Town'].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        if (!pickupLocation) setPickupLocation(loc);
                        else if (!dropoffLocation) handleLocationChange('dropoff', loc);
                      }}
                      className="w-full text-left text-sm text-slate-700 hover:text-yellow-400 hover:bg-slate-100 px-3 py-2 rounded transition-colors"
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-4 md:px-6 py-4 md:py-6 border-t md:border-t-0 bg-white md:bg-gray-50">
                <button
                  onClick={handleBookRide}
                  disabled={!pickupLocation || !dropoffLocation}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-slate-900 font-bold py-3 md:py-4 rounded-xl transition-all duration-300 shadow-lg"
                >
                  Book Ride Now
                </button>
              </div>
            </div>
          )}

          {bookingState === 'finding' && (
            <div className="flex flex-col items-center justify-center h-full px-4 py-8">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-yellow-400 rounded-full animate-pulse"></div>
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                  <span className="text-3xl">🚗</span>
                </div>
              </div>
              <p className="text-lg md:text-xl font-bold text-slate-900 text-center mb-2">Finding Driver...</p>
              <p className="text-sm text-slate-600 text-center">
                From {pickupLocation} to {dropoffLocation}
              </p>
            </div>
          )}

          {bookingState === 'found' && driverInfo && (
            <div className="flex flex-col items-center justify-center h-full px-4 py-8">
              <div className="w-full max-w-sm bg-gradient-to-br from-yellow-50 to-slate-50 rounded-2xl border-2 border-yellow-400 p-6 shadow-xl">
                <div className="flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-full mx-auto mb-4">
                  <span className="text-3xl">🏍️</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 text-center mb-1">Driver En Route</h3>
                <p className="text-sm text-slate-600 text-center mb-6">Arriving in 4 minutes</p>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-1">Driver</p>
                    <p className="text-lg font-bold text-slate-900">{driverInfo.name}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-semibold text-slate-900">{driverInfo.rating}</span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-1">Vehicle</p>
                    <p className="text-sm font-medium text-slate-900">{driverInfo.vehicle}</p>
                    <p className="text-xs text-slate-500">{driverInfo.plate}</p>
                  </div>

                  <div className="bg-slate-900 text-white rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-400 mb-1">Total Fare</p>
                    <p className="text-2xl font-bold">{fare}</p>
                  </div>
                </div>

                <button
                  onClick={resetBooking}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all"
                >
                  Cancel Ride
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderRides = () => {
    return (
      <div className="pb-24 md:pb-6 pt-4 md:pt-8 px-4 md:max-w-4xl md:mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rides</h2>
        <div className="space-y-3">
          {mockRides.slice(0, 5).map((ride) => (
            <div key={ride.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-yellow-300 transition-all duration-300">
              <div className="flex justify-between items-start mb-2">
                <p className="font-semibold text-slate-900">{ride.route}</p>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  ride.status === 'Completed'
                    ? 'bg-green-100 text-green-700'
                    : ride.status === 'In Progress'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {ride.status}
                </span>
              </div>
              <p className="text-sm text-slate-600">Driver: {ride.driver}</p>
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-slate-500">{ride.timestamp}</p>
                <p className="font-semibold text-slate-900">{ride.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderWallet = () => {
    return (
      <div className="pb-24 md:pb-6 pt-4 md:pt-8 px-4 md:max-w-4xl md:mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Wallet</h2>
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-lg p-6 mb-6 shadow-xl">
          <p className="text-sm opacity-90 mb-2">Balance</p>
          <p className="text-4xl font-bold">₹2,450</p>
          <button className="mt-4 bg-yellow-400 text-slate-900 font-semibold px-4 py-2 rounded-lg hover:bg-yellow-500 transition-all">
            Add Money
          </button>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700">Recent Transactions</h3>
          {[
            { desc: 'Ride to Park Street', amount: '-₹145', time: '2:30 PM' },
            { desc: 'Add Money', amount: '+₹500', time: '1:15 PM' },
            { desc: 'Ride to Airport', amount: '-₹285', time: '12:00 PM' },
          ].map((txn, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg flex justify-between items-center border border-gray-200">
              <div>
                <p className="font-medium text-slate-900">{txn.desc}</p>
                <p className="text-xs text-slate-600">{txn.time}</p>
              </div>
              <p className={`font-bold ${txn.amount.startsWith('+') ? 'text-green-600' : 'text-slate-900'}`}>
                {txn.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderProfile = () => {
    return (
      <div className="pb-24 md:pb-6 pt-4 md:pt-8 px-4 md:max-w-4xl md:mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Profile</h2>

        <div className="bg-white rounded-lg p-6 mb-6 border border-gray-200">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">Arjun Sharma</p>
              <p className="text-sm text-slate-600">arjun.sharma@email.com</p>
            </div>
          </div>

          <div className="space-y-4 border-t border-gray-200 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-700">Total Rides</span>
              <span className="font-bold text-slate-900">87</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-700">Rating</span>
              <div className="flex items-center">
                <Star size={16} className="text-yellow-400 fill-yellow-400 mr-1" />
                <span className="font-bold text-slate-900">4.8</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-700">Member Since</span>
              <span className="font-bold text-slate-900">Jan 2023</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    );
  };

  const contentMap = {
    home: renderHome,
    rides: renderRides,
    wallet: renderWallet,
    profile: renderProfile,
  };

  return (
    <div className="md:bg-gray-50 md:min-h-screen">
      <div className="md:hidden">
        {contentMap[activeTab]()}
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <div className="hidden md:flex md:flex-col md:h-screen">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-yellow-400 p-2 rounded-lg">
              <span className="text-xl">🏍️</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">BikeHub</h1>
          </div>
          <button
            onClick={handleLogout}
            className="text-slate-600 hover:text-slate-900 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          {contentMap[activeTab]()}
        </div>
      </div>
    </div>
  );
}
