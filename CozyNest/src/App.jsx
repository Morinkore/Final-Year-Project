import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components';

// Main Pages
import Home from './Pages/Home';
import Booking from './Pages/Booking';
import Payment from './Pages/Payment';
import Confirmation from './Pages/Confirmation';
import Login from './Pages/Login';
import Register from './Pages/Register';

// Admin Pages
import Dashboard from './Pages/admin/Dashboard';
import Bookings from './Pages/admin/Bookings';
import Customers from './Pages/admin/Customers';
import Payments from './Pages/admin/Payments';
import Reviews from './Pages/admin/Reviews';
import Rooms from './Pages/admin/Rooms';
import Logout from './Pages/admin/Logout';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Routes - Protected */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/bookings" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Bookings />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/customers" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Customers />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/payments" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Payments />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reviews" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Reviews />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/rooms" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Rooms />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/logout" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Logout />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
