import React, { useState } from 'react';
import Im1 from '../assets/im1.png';
import Im2 from '../assets/im2.png';
import It from '../assets/symbol.png';
import lg from '../assets/sym.png';

export default function LoginPage({ onLoginSuccess, goToRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.email && formData.password) {
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }
  };

  return (
    <div className="min-h-screen max-w-[1440px] mx-auto  flex flex-col md:flex-row font-nunito bg-white">
      {/* LEFT SECTION (Purple Branding) */}
      <div className="w-full md:w-1/2 bg-[#856DF3] text-white flex flex-col justify-between p-8 lg:p-12 relative overflow-hidden">
        <div className="flex items-center space-x-2 z-10">
          <div className="relative flex flex-col justify-between items-center">
            <img src={It} alt="ShipNow Logo Icon" className="" />
          </div>
          <span className="font-black italic text-4xl tracking-wider uppercase">
            SHIPNOW
          </span>
        </div>

        <div className="relative my-12 flex justify-center items-center">
          <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl relative">
            <img
              src={Im1}
              alt="Delivery Truck Cargo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-60 left-100 sm:right-6 lg:right-10 w-32 h-44 sm:w-36 sm:h-48 rounded-xl overflow-hidden shadow-xl z-10">
            <img
              src={Im2}
              alt="Customer Scanning Package"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="text-center z-10 max-w-md mx-auto mb-4">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">
            Welcome to ShipNow
          </h1>
          <p className="text-purple-100 text-sm sm:text-base leading-relaxed opacity-90">
            Manage your shipments, fleet, and warehouse in one smart dashboard.
          </p>
        </div>
      </div>

      {/* RIGHT SECTION (Login Form) */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 lg:p-16 bg-white">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-4">
            <div className="relative flex flex-col justify-between items-center">
              <img src={lg} alt="Brand Graphic" />
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-400 text-sm">
              Log in to continue managing your logistics with ShipNow
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter a valid email address"
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-100/70 border border-transparent text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:bg-white focus:border-[#7C66EE] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-gray-100/70 border border-transparent text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:bg-white focus:border-[#7C66EE] transition-all pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.012 10.012 0 013.682-.763c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m-1.782-1.782a3 3 0 00-4.243-4.243m4.243 4.243L3 3l18 18"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-[#7C66EE] focus:ring-[#7C66EE] border-gray-300"
                />
                <span className="text-gray-600 font-medium">Remember Me</span>
              </label>

              <a
                href="#forgot"
                className="text-[#7C66EE] font-medium hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-[#222222] text-white py-3 rounded-lg font-semibold text-sm hover:bg-black transition-colors duration-200 shadow-md"
            >
              Login
            </button>
          </form>

          <div className="text-center mt-6 text-xs text-gray-500">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={goToRegister}
              className="text-[#7C66EE] font-semibold hover:underline bg-transparent border-none cursor-pointer"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}