import React, { useState } from 'react';
import axios from 'axios';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  
    try {
      const response = await axios.post(`${API_URL}/auth/login`, credentials);
      
      const { token, user } = response.data.payload;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      alert("Login Berhasil!");
      window.location.href = '/calculator';
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="p-8 bg-white shadow-md rounded-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <input className="w-full p-2 mb-4 border rounded" type="email" placeholder="Email" 
               onChange={(e) => setCredentials({...credentials, email: e.target.value})} required />
        <input className="w-full p-2 mb-6 border rounded" type="password" placeholder="Password" 
               onChange={(e) => setCredentials({...credentials, password: e.target.value})} required />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;