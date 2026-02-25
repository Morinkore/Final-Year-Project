import { useState } from 'react';
import { Search, Download, CheckCircle } from 'lucide-react';
import { AdminSidebar } from '../../components';
import { mockBookings } from '../../data/mockData';

function Payments() {
  const [searchQuery, setSearchQuery] = useState('');

  const payments = mockBookings.map(booking => ({
    id: `PAY${booking.id.slice(2)}`,
    bookingId: booking.id,
    guestName: booking.guestName,
    amount: booking.total,
    date: booking.checkin,
    method: 'Credit Card',
    status: booking.status === 'Confirmed' ? 'Paid' : 'Pending',
  }));

  const filteredPayments = payments.filter(payment => 
    payment.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Refunded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalRevenue = payments
    .filter(p => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);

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
            <h2 className="text-white text-2xl font-semibold">Payments</h2>
            <p className="text-white/80 text-sm mt-1">Manage all payment transactions</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search payments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
              />
            </div>
            <button className="bg-[#DFBB73] text-white px-4 py-2 flex items-center gap-2 hover:bg-[#d4a85c] transition-colors">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Total Revenue</p>
            <h3 className="text-2xl font-bold text-[#b48458]">${totalRevenue.toLocaleString()}</h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Paid Transactions</p>
            <h3 className="text-2xl font-bold text-green-600">
              {payments.filter(p => p.status === 'Paid').length}
            </h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Pending Payments</p>
            <h3 className="text-2xl font-bold text-yellow-600">
              {payments.filter(p => p.status === 'Pending').length}
            </h3>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white/95 backdrop-blur-sm shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#b48458] text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Payment ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Booking ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Guest Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Method</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{payment.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{payment.bookingId}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{payment.guestName}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      ${payment.amount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{payment.date}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{payment.method}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-medium ${getStatusColor(payment.status)}`}>
                        {payment.status === 'Paid' && <CheckCircle size={12} className="inline mr-1" />}
                        {payment.status}
                      </span>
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

export default Payments;
