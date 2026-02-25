import { Link, useLocation } from 'react-router-dom';
import { 
  Bed, 
  Users, 
  Calendar, 
  CreditCard, 
  Star, 
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function AdminSidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { id: 'rooms', label: 'Manage Rooms', icon: Bed, path: '/admin/rooms' },
    { id: 'customers', label: 'Customers', icon: Users, path: '/admin/customers' },
    { id: 'bookings', label: 'Bookings', icon: Calendar, path: '/admin/bookings' },
    { id: 'payments', label: 'Payments', icon: CreditCard, path: '/admin/payments' },
    { id: 'reviews', label: 'Reviews', icon: Star, path: '/admin/reviews' },
  ];

  return (
    <aside className="w-64 bg-[#b48458] text-white min-h-screen flex flex-col">
      {/* Logo */}
      <Link to="/" className="p-6 text-center">
        <img 
          src="/images/Logo-nb.png" 
          alt="Cozy Nest Logo" 
          className="h-16 mx-auto"
        />
      </Link>

      {/* Menu */}
      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                    isActive 
                      ? 'bg-[#DFBB73] text-white' 
                      : 'hover:bg-[#DFBB73]/80'
                  }`}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full hover:bg-[#DFBB73]/80 transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
