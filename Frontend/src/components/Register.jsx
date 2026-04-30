import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({ 
    name: '', username: '', email: '', phone: '', password: '' 
  });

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
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <input className="w-full p-2 mb-4 border rounded" type="text" placeholder="Full Name" onChange={(e) => setForm({...form, name: e.target.value})} required />
        <input className="w-full p-2 mb-4 border rounded" type="text" placeholder="Username" onChange={(e) => setForm({...form, username: e.target.value})} required />
        <input className="w-full p-2 mb-4 border rounded" type="email" placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} required />
        <input className="w-full p-2 mb-4 border rounded" type="text" placeholder="Phone (e.g. +62...)" onChange={(e) => setForm({...form, phone: e.target.value})} />
        <input className="w-full p-2 mb-6 border rounded" type="password" placeholder="Password" onChange={(e) => setForm({...form, password: e.target.value})} required />
        <button className="w-full bg-green-600 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default Register;