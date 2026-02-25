import { useState } from 'react';
import { Search, Mail, Phone, Eye } from 'lucide-react';
import { AdminSidebar } from '../../components';
import { mockCustomers } from '../../data/mockData';

function Customers() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = mockCustomers.filter(customer => 
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <h2 className="text-white text-2xl font-semibold">Customers</h2>
            <p className="text-white/80 text-sm mt-1">Manage hotel customers</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>
        </div>

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCustomers.map((customer) => (
            <div key={customer.id} className="bg-white/95 backdrop-blur-sm p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-[#b48458] flex items-center justify-center text-white text-xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <button className="p-2 text-[#b48458] hover:bg-[#b48458]/10">
                  <Eye size={20} />
                </button>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-1">{customer.name}</h3>
              
              <div className="space-y-2 mt-4">
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <Mail size={16} className="text-[#b48458]" />
                  {customer.email}
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <Phone size={16} className="text-[#b48458]" />
                  {customer.phone}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Bookings:</span>
                  <span className="font-semibold text-[#b48458]">{customer.bookings}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Total Spent:</span>
                  <span className="font-semibold text-[#b48458]">
                    ${customer.totalSpent.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Customers;
