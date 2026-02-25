// Room data
export const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    image: '/images/deluxe.jpg',
    price: 2000,
    description: 'Experience refined comfort in our Deluxe Room blending contemporary design, plush bedding, and premium finishes for a stay that feels effortlessly elegant.',
    amenities: ['King Bed', 'Free Wi-Fi', 'Coffee', 'Bath Tub', 'Smart TV'],
  },
  {
    id: 2,
    name: 'Standard Room',
    image: '/images/Standard.jpg',
    price: 1000,
    description: 'A cozy retreat crafted for comfort, featuring warm interiors, modern amenities, and a serene atmosphere perfect for unwinding after a long day.',
    amenities: ['King Bed', 'Free Wi-Fi', 'Tea', 'Smart TV'],
  },
  {
    id: 3,
    name: 'Honeymoon Suite',
    image: '/images/Suites.jpg',
    price: 3000,
    description: 'A private haven designed just for two featuring elegant décor, breathtaking views, and unforgettable moments.',
    amenities: ['King Bed', 'Free Wi-Fi', 'Hot Tub', 'Smart TV'],
  },
  {
    id: 4,
    name: 'Suite',
    image: '/images/Suites.jpg',
    price: 3000,
    description: 'Indulge in spacious luxury our Suite offers refined living with a private lounge, sophisticated décor, and the perfect touch of exclusivity.',
    amenities: ['King Bed', 'Free Wi-Fi', 'Jacuzzi', 'Smart TV', 'Coffee'],
  },
];

// Room prices for calculations
export const roomPrices = {
  'Standard Room': 1000,
  'Deluxe Room': 2000,
  'Suite': 3000,
  'Honeymoon Suite': 3000,
};

// Facilities data
export const facilities = [
  {
    id: 1,
    name: 'RESTAURANT',
    image: '/images/Rest.jpg',
    description: 'A delightful culinary escape offering exquisite dishes, elegant ambiance, and flavors that turn every meal into a memorable dining experience.',
  },
  {
    id: 2,
    name: 'GYM',
    image: '/images/Gym.jpg',
    description: 'A modern fitness haven equipped with state-of-the-art machines, inspiring energy, and a refreshing space to keep your body active.',
  },
  {
    id: 3,
    name: 'SWIMMING POOL',
    image: '/images/Swimming.jpg',
    description: 'A tranquil oasis designed for pure relaxation, featuring crystal-clear waters, sun-kissed lounges, and the perfect escape to unwind.',
  },
];

// Reviews data
export const reviews = [
  {
    id: 1,
    name: 'Sarah Williams',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    text: 'Absolutely amazing experience! The rooms were spotless, the service was exceptional, and the atmosphere was pure luxury. Highly recommended!',
  },
  {
    id: 2,
    name: 'Michael Johnson',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4,
    text: 'The Deluxe Room was incredibly comfortable. I loved the modern design and peaceful environment. Will definitely visit again!',
  },
  {
    id: 3,
    name: 'Emily Davis',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 4,
    text: 'Beautiful ambiance and fantastic facilities. The swimming pool area was my favorite spot. Great value for money!',
  },
];

// Mock bookings data for admin
export const mockBookings = [
  {
    id: 'BK001',
    guestName: 'John Smith',
    email: 'john@example.com',
    room: 'Deluxe Room',
    checkin: '2025-03-01',
    checkout: '2025-03-05',
    guests: '2',
    rooms: '1',
    total: 8000,
    status: 'Confirmed',
  },
  {
    id: 'BK002',
    guestName: 'Jane Doe',
    email: 'jane@example.com',
    room: 'Standard Room',
    checkin: '2025-03-02',
    checkout: '2025-03-04',
    guests: '1',
    rooms: '1',
    total: 2000,
    status: 'Pending',
  },
  {
    id: 'BK003',
    guestName: 'Robert Brown',
    email: 'robert@example.com',
    room: 'Suite',
    checkin: '2025-03-05',
    checkout: '2025-03-10',
    guests: '4',
    rooms: '2',
    total: 30000,
    status: 'Confirmed',
  },
];

// Mock customers data for admin
export const mockCustomers = [
  {
    id: 'C001',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '+1 234 567 8901',
    bookings: 3,
    totalSpent: 15000,
  },
  {
    id: 'C002',
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+1 234 567 8902',
    bookings: 1,
    totalSpent: 2000,
  },
  {
    id: 'C003',
    name: 'Robert Brown',
    email: 'robert@example.com',
    phone: '+1 234 567 8903',
    bookings: 5,
    totalSpent: 45000,
  },
];

// Stats for admin dashboard
export const dashboardStats = {
  newBookings: 8461,
  booked: 8461,
  checkIn: 753,
  checkOut: 516,
  availableRooms: 683,
  soldOutRooms: 156,
};

// Chart data for admin dashboard
export const chartData = [
  { day: 'Sun', checkIn: 20, checkOut: 10 },
  { day: 'Mon', checkIn: 40, checkOut: 30 },
  { day: 'Tue', checkIn: 60, checkOut: 50 },
  { day: 'Wed', checkIn: 80, checkOut: 60 },
  { day: 'Thu', checkIn: 30, checkOut: 20 },
  { day: 'Fri', checkIn: 20, checkOut: 10 },
  { day: 'Sat', checkIn: 50, checkOut: 40 },
];
