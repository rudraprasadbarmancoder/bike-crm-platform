export const mockBikes = [
  { id: 1, name: 'Moto Lite', price: 45, waitTime: '2 min', image: '🏍️' },
  { id: 2, name: 'Moto Premium', price: 65, waitTime: '5 min', image: '🏍️' },
  { id: 3, name: 'Moto Plus', price: 85, waitTime: '8 min', image: '🏍️' },
];

export const mockLocations = [
  'Salt Lake Sector V',
  'Park Street',
  'New Town',
  'Kolkata Airport',
  'Howrah Station',
  'Dakshineswar Temple',
  'Victoria Memorial',
  'Indian Museum',
  'South City Mall',
  'Rabindra Sarovar',
];

export const mockRides = [
  {
    id: 1,
    customerName: 'Rudra Prasad Barman',
    driver: 'Arjun Kumar',
    route: 'Salt Lake Sector V → Park Street',
    status: 'Completed',
    amount: '₹145',
    timestamp: '2:30 PM',
  },
  {
    id: 2,
    customerName: 'Priya Desai',
    driver: 'Rajeev Singh',
    route: 'New Town → Howrah Station',
    status: 'Completed',
    amount: '₹320',
    timestamp: '1:45 PM',
  },
  {
    id: 3,
    customerName: 'Vikram Patel',
    driver: 'Mohan Reddy',
    route: 'Kolkata Airport → Downtown',
    status: 'In Progress',
    amount: '₹285',
    timestamp: '12:15 PM',
  },
  {
    id: 4,
    customerName: 'Neha Gupta',
    driver: 'Ramesh Kumar',
    route: 'Victoria Memorial → South City',
    status: 'Completed',
    amount: '₹195',
    timestamp: '11:30 AM',
  },
  {
    id: 5,
    customerName: 'Arun Kumar',
    driver: 'Suresh Yadav',
    route: 'Park Street → Dakshineswar',
    status: 'Completed',
    amount: '₹375',
    timestamp: '10:20 AM',
  },
  {
    id: 6,
    customerName: 'Sneha Bhat',
    driver: 'Krishna Murthy',
    route: 'New Town → Indian Museum',
    status: 'Cancelled',
    amount: '₹110',
    timestamp: '9:45 AM',
  },
  {
    id: 7,
    customerName: 'Rajesh Singh',
    driver: 'Karan Sharma',
    route: 'Howrah Station → South City Mall',
    status: 'Completed',
    amount: '₹265',
    timestamp: '9:00 AM',
  },
  {
    id: 8,
    customerName: 'Anjali Verma',
    driver: 'Vikas Patel',
    route: 'Salt Lake → Rabindra Sarovar',
    status: 'Completed',
    amount: '₹125',
    timestamp: '8:15 AM',
  },
];

export const mockStats = {
  totalRidesToday: 1247,
  activeRiders: 342,
  revenue: '₹85,420',
  issues: 23,
};

export const mockUsers = [
  {
    id: 1,
    name: 'Rohit Sharma',
    email: 'rohit.sharma@email.com',
    phone: '9876543210',
    rides: 45,
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Priya Desai',
    email: 'priya.desai@email.com',
    phone: '9876543211',
    rides: 32,
    rating: 4.9,
  },
  {
    id: 3,
    name: 'Vikram Patel',
    email: 'vikram.patel@email.com',
    phone: '9876543212',
    rides: 78,
    rating: 4.7,
  },
];
