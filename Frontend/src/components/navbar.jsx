import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-bold text-blue-600">DigiCalc</h1>
        <div className="flex gap-4 text-gray-600 font-medium">
          <Link to="/calculator" className="hover:text-blue-500">Calculator</Link>
          <Link to="/plan" className="hover:text-blue-500">Plans</Link>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">
              {user.plan_type || 'Free'} Plan
            </span>
            <span className="text-gray-700">Hi, {user.name}</span>
            <button onClick={handleLogout} className="text-red-500 text-sm font-semibold">Logout</button>
          </>
        ) : (
          <div className="flex gap-4">
            <Link to="/login" className="text-blue-600">Login</Link>
            <Link to="/register" className="bg-blue-600 text-white px-4 py-1 rounded">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;