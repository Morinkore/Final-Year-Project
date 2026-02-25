import { useState } from 'react';
import { Search, Eye, CheckCircle, XCircle } from 'lucide-react';
import { AdminSidebar } from '../../components';
import { mockBookings } from '../../data/mockData';

function Bookings() {
  const [searchQuery, setSearchQuery] = useState('');
  const [bookings, setBookings] = useState(mockBookings);

  const filteredBookings = bookings.filter(booking => 
    booking.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStatusChange = (bookingId, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div 
      className="min-h-screen flex"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(/images/Admin.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <AdminSidebar />

      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-white text-2xl font-semibold">Bookings</h2>
            <p className="text-white/80 text-sm mt-1">Manage all hotel bookings</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search bookings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white/95 backdrop-blur-sm shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#b48458] text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Booking ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Guest Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Room</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Check-in</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Check-out</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Total</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{booking.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{booking.guestName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{booking.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{booking.room}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{booking.checkin}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{booking.checkout}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      ${booking.total.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="p-1 text-blue-600 hover:bg-blue-100">
                          <Eye size={18} />
                        </button>
                        {booking.status === 'Pending' && (
                          <>
                            <button 
                              onClick={() => handleStatusChange(booking.id, 'Confirmed')}
                              className="p-1 text-green-600 hover:bg-green-100"
                            >
                              <CheckCircle size={18} />
                            </button>
                            <button 
                              onClick={() => handleStatusChange(booking.id, 'Cancelled')}
                              className="p-1 text-red-600 hover:bg-red-100"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Bookings;
