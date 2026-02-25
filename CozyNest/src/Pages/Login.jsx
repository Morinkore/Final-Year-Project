import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    const result = login(formData.email, formData.password);
    
    if (result.success) {
      if (result.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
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
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[#FFF0BF] text-sm mb-2 text-center">Email</label>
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
            <label className="block text-[#FFF0BF] text-sm mb-2 text-center">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#DFBB73] text-white py-3 font-medium hover:bg-[#d4a85c] transition-colors mt-4"
          >
            Login
          </button>

          <p className="text-center text-[#FFF0BF] text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#FFF0BF] font-bold hover:underline">
              Register
            </Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-black/20 text-xs text-[#FFF0BF]">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Admin: admin@cozynest.com / admin</p>
            <p>User: any email / any password</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
