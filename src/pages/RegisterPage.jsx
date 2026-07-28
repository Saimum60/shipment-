import React, { useState } from 'react';

const RegisterPage =({ goToLogin, onRegisterSuccess }) =>{
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      onRegisterSuccess();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Create Account</h2>
        <p className="text-gray-400 text-sm text-center mb-6">Join ShipNow today</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="John Doe"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-gray-100/70 border border-transparent text-sm focus:outline-none focus:border-[#7C66EE]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="name@company.com"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-gray-100/70 border border-transparent text-sm focus:outline-none focus:border-[#7C66EE]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="Create password"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-gray-100/70 border border-transparent text-sm focus:outline-none focus:border-[#7C66EE]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#7C66EE] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#6853d6] transition shadow-md mt-2"
          >
            Create Account
          </button>
        </form>

        <div className="text-center mt-6 text-xs text-gray-500">
          Already have an account?{' '}
          <button onClick={goToLogin} className="text-[#7C66EE] font-semibold hover:underline">
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}

export default  RegisterPage