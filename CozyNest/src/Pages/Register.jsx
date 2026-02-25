import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullname || !formData.email || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    register(formData.fullname, formData.email, formData.password);
    alert('Account created successfully! Please login.');
    navigate('/login');
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/images/Home.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="bg-[#b48458] p-8 md:p-10 w-full max-w-md shadow-2xl">
        <h2 className="text-center text-[#FFF0BF] text-2xl font-serif mb-8">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#FFF0BF] text-sm mb-1">Full Name</label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>

          <div>
            <label className="block text-[#FFF0BF] text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>

          <div>
            <label className="block text-[#FFF0BF] text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>

          <div>
            <label className="block text-[#FFF0BF] text-sm mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#DFBB73] text-white py-3 font-medium hover:bg-[#d4a85c] transition-colors mt-6"
          >
            Create Account
          </button>

          <p className="text-center text-[#FFF0BF] text-sm mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-[#FFF0BF] font-bold hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
