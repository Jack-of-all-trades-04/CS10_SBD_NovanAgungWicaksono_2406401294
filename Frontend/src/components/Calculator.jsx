import React, { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('');
  const userData = JSON.parse(localStorage.getItem('user')) || { plan_type: 'Free' };
  const userPlan = userData.plan_type;

  const calculate = () => {
    try {
      // Menggunakan eval untuk kalkulasi sederhana sesuai permintaan tugas
      const result = eval(display);
      setDisplay(result.toString());
    } catch {
      setDisplay('Error');
    }
  };

  const FeatureBtn = ({ label, required, action, color = "blue" }) => {
    // Logika penguncian fitur berdasarkan plan_type
    const isLocked = (required === 'Pro' && userPlan === 'Free') || 
                     (required === 'Mathematician' && userPlan !== 'Mathematician');

    return (
      <button 
        onClick={() => !isLocked && action()}
        className={`p-4 rounded-lg font-bold transition-all border-2 ${
          isLocked 
          ? 'bg-gray-100 text-gray-300 cursor-not-allowed border-gray-200' 
          : `bg-white border-${color}-500 text-${color}-600 hover:bg-${color}-50`
        }`}
      >
        {label}
        {isLocked && <span className="block text-[8px] uppercase">Locked</span>}
      </button>
    );
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-50 rounded-3xl shadow-xl border border-gray-200">
      {/* Layar Kalkulator */}
      <div className="bg-white p-6 rounded-2xl mb-6 text-right text-3xl font-mono border-b-4 border-gray-100 min-h-[80px]">
        {display || '0'}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {/* Baris Angka & Operator Dasar (Tersedia untuk SEMUA Plan) */}
        {[7, 8, 9, '/'].map(item => (
          <FeatureBtn key={item} label={item} required="Free" action={() => setDisplay(display + item)} />
        ))}
        {[4, 5, 6, '*'].map(item => (
          <FeatureBtn key={item} label={item} required="Free" action={() => setDisplay(display + item)} />
        ))}
        {[1, 2, 3, '-'].map(item => (
          <FeatureBtn key={item} label={item} required="Free" action={() => setDisplay(display + item)} />
        ))}
        {[0, '.', 'C', '+'].map(item => (
          item === 'C' ? 
          <button key={item} onClick={() => setDisplay('')} className="p-4 bg-red-100 text-red-600 rounded-lg font-bold border-2 border-red-200">C</button> :
          <FeatureBtn key={item} label={item} required="Free" action={() => setDisplay(display + item)} />
        ))}

        {/* Fitur Khusus - Tier Pro */}
        <FeatureBtn label="log" required="Pro" action={() => setDisplay(`Math.log10(${display})`)} color="indigo" />
        <FeatureBtn label="√" required="Pro" action={() => setDisplay(`Math.sqrt(${display})`)} color="indigo" />
        <FeatureBtn label="x²" required="Pro" action={() => setDisplay(`Math.pow(${display},2)`)} color="indigo" />
        
        {/* Tombol Sama Dengan */}
        <button onClick={calculate} className="bg-blue-600 text-white p-4 rounded-lg font-bold shadow-lg hover:bg-blue-700">=</button>

        {/* Fitur Khusus - Tier Mathematician[cite: 2] */}
        <FeatureBtn label="sin" required="Mathematician" action={() => setDisplay(`Math.sin(${display})`)} color="purple" />
        <FeatureBtn label="cos" required="Mathematician" action={() => setDisplay(`Math.cos(${display})`)} color="purple" />
        <FeatureBtn label="³√" required="Mathematician" action={() => setDisplay(`Math.cbrt(${display})`)} color="purple" />
      </div>
      
      <div className="mt-6 p-3 bg-blue-50 rounded-xl text-center border border-blue-100">
        <p className="text-sm text-blue-700">Akun: <strong className="uppercase">{userPlan}</strong></p>
      </div>
    </div>
  );
};

export default Calculator;