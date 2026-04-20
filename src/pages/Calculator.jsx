// src/pages/Calculator.jsx
// EMI Calculator with interactive sliders

import React, { useState } from 'react';

const Calculator = () => {
  const [principal, setPrincipal] = useState(5000000);
  const [rate, setRate] = useState(7.5);
  const [tenure, setTenure] = useState(20);

  const monthlyRate = rate / 12 / 100;
  const numberOfPayments = tenure * 12;
  
  const emi = monthlyRate === 0 
    ? principal / numberOfPayments
    : (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  const totalAmount = emi * numberOfPayments;
  const totalInterest = totalAmount - principal;

  return (
    <div className="pb-20 bg-gradient-to-b from-white via-emerald-50 to-white min-h-screen w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-4 text-center">
            <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">EMI Calculator</span>
          </h1>
          <p className="text-gray-600 text-center mb-16">Calculate your monthly loan installment with ease</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Input Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="space-y-8">
                {/* Principal */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-lg font-bold text-gray-800">Loan Amount</label>
                    <span className="text-2xl font-bold text-emerald-600">₹{(principal / 100000).toFixed(1)}L</span>
                  </div>
                  <input
                    type="range"
                    min="500000"
                    max="10000000"
                    step="100000"
                    value={principal}
                    onChange={(e) => setPrincipal(parseFloat(e.target.value))}
                    className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-2">
                    <span>5L</span>
                    <span>1Cr</span>
                  </div>
                </div>

                {/* Rate */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-lg font-bold text-gray-800">Interest Rate</label>
                    <span className="text-2xl font-bold text-emerald-600">{rate.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="12"
                    step="0.1"
                    value={rate}
                    onChange={(e) => setRate(parseFloat(e.target.value))}
                    className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-2">
                    <span>3%</span>
                    <span>12%</span>
                  </div>
                </div>

                {/* Tenure */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-lg font-bold text-gray-800">Loan Tenure</label>
                    <span className="text-2xl font-bold text-emerald-600">{tenure} Years</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="1"
                    value={tenure}
                    onChange={(e) => setTenure(parseFloat(e.target.value))}
                    className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-2">
                    <span>5 years</span>
                    <span>30 years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {/* Monthly EMI */}
              <div className="bg-gradient-to-br from-emerald-600 to-green-600 rounded-2xl shadow-lg p-8 text-white">
                <p className="text-sm font-semibold opacity-90 mb-4">Monthly EMI</p>
                <p className="text-6xl font-bold mb-4">₹{(emi / 1000).toFixed(0)}K</p>
                <p className="text-sm opacity-75">Per month for {numberOfPayments} months</p>
              </div>

              {/* Breakdown Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <p className="text-gray-600 text-sm font-semibold mb-2">Principal Amount</p>
                  <p className="text-2xl font-bold text-gray-800">₹{(principal / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <p className="text-gray-600 text-sm font-semibold mb-2">Total Interest</p>
                  <p className="text-2xl font-bold text-orange-600">₹{(totalInterest / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 col-span-2">
                  <p className="text-gray-600 text-sm font-semibold mb-2">Total Amount Payable</p>
                  <p className="text-3xl font-bold text-emerald-600">₹{(totalAmount / 100000).toFixed(1)}L</p>
                </div>
              </div>

              {/* Amortization Summary */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-lg mb-4 text-gray-800">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Monthly Payment</span>
                    <span className="font-bold text-gray-800">₹{(emi / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Total Payments</span>
                    <span className="font-bold text-gray-800">{numberOfPayments}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Interest Saved (at 40% principal)</span>
                    <span className="font-bold text-emerald-600">₹{(totalInterest * 0.4 / 100000).toFixed(1)}L</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
