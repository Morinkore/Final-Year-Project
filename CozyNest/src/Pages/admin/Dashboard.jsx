import { useState } from 'react';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';
import { AdminSidebar } from '../../components';
import { dashboardStats, chartData } from '../../data/mockData';

function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');

  const calendarDays = [
    ['', '', '9', '10', '11', '12', '13'],
    ['14', '15', '16', '17', '18', '19', '20'],
  ];
  const activeDay = '9';

  const stats = [
    { label: 'New Booking', value: dashboardStats.newBookings, trend: 'up' },
    { label: 'Booked', value: dashboardStats.booked, trend: 'up' },
    { label: 'Check In', value: dashboardStats.checkIn, trend: 'up' },
    { label: 'Check Out', value: dashboardStats.checkOut, trend: 'down' },
  ];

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
        {/* Top Bar */}
        <div className="flex flex-wrap justify-between items-start mb-8 gap-4">
          <div>
            <h2 className="text-white text-2xl font-semibold">Dashboard</h2>
            <p className="text-white/90 text-sm mt-1">
              Hi Admin 👋<br />
              Everything's ready. Guests are waiting. Let's create great stays today!
            </p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold text-[#b48458]">{stat.value.toLocaleString()}</h3>
                  <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                </div>
                <div className={`p-2 ${stat.trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {stat.trend === 'up' ? (
                    <TrendingUp size={20} className="text-green-600" />
                  ) : (
                    <TrendingDown size={20} className="text-red-600" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Calendar */}
          <div className="bg-white/95 backdrop-blur-sm p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Recent Booking Schedule
            </h3>
            <table className="w-full text-center">
              <thead>
                <tr>
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                    <th key={day} className="py-2 bg-[#DFBB73] text-white text-sm">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {calendarDays.map((week, weekIdx) => (
                  <tr key={weekIdx}>
                    {week.map((day, dayIdx) => (
                      <td 
                        key={dayIdx} 
                        className={`py-3 border border-gray-200 text-sm ${
                          day === activeDay 
                            ? 'bg-[#b48458] text-white' 
                            : 'text-gray-700'
                        }`}
                      >
                        {day}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Chart */}
          <div className="bg-white/95 backdrop-blur-sm p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Reservation Stats
            </h3>
            <div className="flex items-end justify-between h-48 gap-2">
              {chartData.map((data, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                  <div className="flex gap-1 w-full justify-center">
                    <div 
                      className="w-4 bg-[#b48458]"
                      style={{ height: `${data.checkIn * 2}px` }}
                    />
                    <div 
                      className="w-4 bg-[#DFBB73]"
                      style={{ height: `${data.checkOut * 2}px` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600">{data.day}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#b48458]" />
                <span className="text-sm text-gray-600">Check In</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#DFBB73]" />
                <span className="text-sm text-gray-600">Check Out</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-[#b48458]/95 text-white p-6 text-center">
            <h3 className="text-lg mb-2">Available Room Today</h3>
            <span className="text-5xl font-bold">{dashboardStats.availableRooms}</span>
          </div>
          <div className="bg-[#b48458]/95 text-white p-6 text-center">
            <h3 className="text-lg mb-2">Sold Out Room Today</h3>
            <span className="text-5xl font-bold">{dashboardStats.soldOutRooms}</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
