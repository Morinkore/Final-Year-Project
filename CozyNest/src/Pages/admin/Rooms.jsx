import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Bed, Wifi, Coffee, Bath, Tv } from 'lucide-react';
import { AdminSidebar } from '../../components';
import { rooms } from '../../data/mockData';

function Rooms() {
  const [searchQuery, setSearchQuery] = useState('');
  const [roomsList, setRoomsList] = useState(rooms);

  const filteredRooms = roomsList.filter(room => 
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const amenityIcons = {
    'King Bed': Bed,
    'Free Wi-Fi': Wifi,
    'Coffee': Coffee,
    'Tea': Coffee,
    'Bath Tub': Bath,
    'Hot Tub': Bath,
    'Jacuzzi': Bath,
    'Smart TV': Tv,
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this room?')) {
      setRoomsList(roomsList.filter(r => r.id !== id));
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
            <h2 className="text-white text-2xl font-semibold">Manage Rooms</h2>
            <p className="text-white/80 text-sm mt-1">Add, edit, or remove rooms</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
              />
            </div>
            <button className="bg-[#DFBB73] text-white px-4 py-2 flex items-center gap-2 hover:bg-[#d4a85c] transition-colors">
              <Plus size={18} />
              Add Room
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Total Rooms</p>
            <h3 className="text-2xl font-bold text-[#b48458]">{roomsList.length}</h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Available</p>
            <h3 className="text-2xl font-bold text-green-600">683</h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Booked</p>
            <h3 className="text-2xl font-bold text-yellow-600">156</h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Maintenance</p>
            <h3 className="text-2xl font-bold text-red-600">12</h3>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <div key={room.id} className="bg-white/95 backdrop-blur-sm shadow-lg">
              <div className="h-48">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{room.name}</h3>
                  <span className="text-[#b48458] font-bold">${room.price.toLocaleString()}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{room.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.amenities.slice(0, 4).map((amenity, idx) => {
                    const Icon = amenityIcons[amenity] || Bed;
                    return (
                      <span key={idx} className="bg-gray-100 px-2 py-1 text-xs text-gray-600 flex items-center gap-1">
                        <Icon size={12} />
                        {amenity}
                      </span>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-[#b48458] text-white py-2 flex items-center justify-center gap-2 hover:bg-[#8c6239] transition-colors">
                    <Edit2 size={16} />
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(room.id)}
                    className="px-3 py-2 bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Rooms;
