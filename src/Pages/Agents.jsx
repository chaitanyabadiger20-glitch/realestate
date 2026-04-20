// src/pages/Agents.jsx
// Agents page with all agent profiles
// ORIGINAL APP.JSX LINES: 1085-1135 (Agents component)

import React from 'react';
import { Phone, Star } from 'lucide-react';
import { agents } from '../data/mockData';

const Agents = () => {
  return (
    <div className="pt-36 pb-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold mb-2 text-center">
          <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Meet Our Experts</span>
        </h1>
        <p className="text-gray-600 text-center mb-12">Trusted professionals with years of real estate experience</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <div key={agent.id} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div 
                  className="h-48 group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: agent.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{agent.name}</h3>
                  
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">{agent.rating}</span>
                  </div>

                  <div className="space-y-2 mb-6 text-sm text-gray-600">
                    <p>📋 {agent.listings} Active Listings</p>
                    <p>📅 {agent.experience} Experience</p>
                    <p>🏆 Specialist: {agent.specialty}</p>
                  </div>

                  <div className="space-y-2">
                    <button className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-2 rounded-lg font-bold hover:shadow-lg transition-all text-sm">
                      <Phone className="w-4 h-4 inline mr-2" />
                      {agent.phone}
                    </button>
                    <button className="w-full border-2 border-emerald-600 text-emerald-600 py-2 rounded-lg font-bold hover:bg-emerald-50 transition-all text-sm">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Agents;
