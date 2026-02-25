import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components';
import { roomPrices } from '../data/mockData';

function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const preselectedRoom = searchParams.get('room') || '';

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phone: '',
    checkin: '',
    checkout: '',
    guests: '',
    rooms: '',
    room: preselectedRoom,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullname || !formData.email || !formData.phone || 
        !formData.checkin || !formData.checkout || !formData.guests || 
        !formData.rooms || !formData.room) {
      alert('Please fill in all booking details');
      return;
    }

    const checkInDate = new Date(formData.checkin);
    const checkOutDate = new Date(formData.checkout);
    const oneDay = 1000 * 60 * 60 * 24;
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / oneDay);

    if (nights <= 0) {
      alert('Check-out date must be after check-in date');
      return;
    }

    const pricePerNight = roomPrices[formData.room] || 0;
    const total = pricePerNight * nights * parseInt(formData.rooms);

    const queryParams = new URLSearchParams({
      room: formData.room,
      checkin: formData.checkin,
      checkout: formData.checkout,
      guests: formData.guests,
      rooms: formData.rooms,
      nights: nights.toString(),
      total: total.toString(),
      fullname: formData.fullname,
      email: formData.email,
    });

    navigate(`/payment?${queryParams.toString()}`);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section 
        className="min-h-screen flex items-center justify-center px-4 py-24"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/images/Home.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="bg-[#b48458] p-8 md:p-10 w-full max-w-md shadow-2xl">
          <h2 className="text-center text-[#FFF0BF] text-2xl font-serif mb-8">
            Book Your Stay
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#FFF0BF] text-sm mb-1">Full Name</label>
              <input
                type="text"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-[#FFF0BF] text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-[#FFF0BF] text-sm mb-1">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#FFF0BF] text-sm mb-1">Check-in</label>
                <input
                  type="date"
                  name="checkin"
                  value={formData.checkin}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                />
              </div>
              <div>
                <label className="block text-[#FFF0BF] text-sm mb-1">Check-out</label>
                <input
                  type="date"
                  name="checkout"
                  value={formData.checkout}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#FFF0BF] text-sm mb-1">Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                >
                  <option value="">Select</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4+">4+</option>
                </select>
              </div>
              <div>
                <label className="block text-[#FFF0BF] text-sm mb-1">Rooms</label>
                <select
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                >
                  <option value="">Select</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4+">4+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#FFF0BF] text-sm mb-1">Room Type</label>
              <select
                name="room"
                value={formData.room}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
              >
                <option value="">Choose Room</option>
                <option value="Standard Room">Standard Room - $1,000/night</option>
                <option value="Deluxe Room">Deluxe Room - $2,000/night</option>
                <option value="Suite">Suite - $3,000/night</option>
                <option value="Honeymoon Suite">Honeymoon Suite - $3,000/night</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#DFBB73] text-white py-4 font-medium hover:bg-[#d4a85c] transition-colors mt-6"
            >
              Proceed to Payment
            </button>

            <p className="text-center text-[#FFF0BF] text-sm mt-4">
              We'll send a confirmation email after booking.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Booking;
