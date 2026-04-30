import React from 'react';
import axios from 'axios';

const PlanMethod = () => {
  const handleSelectPlan = async (planId) => {
    const token = localStorage.getItem('token');
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  
    try {
      const res = await axios.post(`${API_URL}/transaction/create`, 
        { item_id: planId, quantity: 1, description: 'Upgrade Plan' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      const transactionId = res.data.payload.id;
  
      if (window.confirm("Bayar sekarang?")) {
        await axios.post(`${API_URL}/transaction/pay/${transactionId}`, 
          {}, 
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Pembayaran Berhasil!");
        window.location.href = '/calculator';
      }
    } catch (err) {
      alert("Gagal memproses transaksi.");
    }
  };

  return (
    <div className="p-10 text-center">
      <h1 className="text-2xl font-bold mb-5">Select Plan</h1>
      <div className="flex gap-4 justify-center">
        {}
        <button onClick={() => handleSelectPlan(1)} className="p-4 bg-gray-200 rounded">Free (ID: 1)</button>
        <button onClick={() => handleSelectPlan(2)} className="p-4 bg-blue-200 rounded">Pro (ID: 2)</button>
        <button onClick={() => handleSelectPlan(3)} className="p-4 bg-purple-200 rounded">Mathematician (ID: 3)</button>
      </div>
    </div>
  );
};

export default PlanMethod;