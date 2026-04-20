// src/pages/Listings.jsx
// Listings page with property grid, filters, and list view toggle
// ORIGINAL APP.JSX LINES: 485-880 (Listings component)

import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { properties } from '../data/mockData';

const Listings = ({ setCurrentPage, setSelectedProperty }) => {
  const [filteredProps, setFilteredProps] = useState(properties);
  const [view, setView] = useState('grid');
  const [filters, setFilters] = useState({
    beds: '',
    minPrice: '',
    maxPrice: '',
    location: '',
    type: ''
  });

  useEffect(() => {
    let result = properties;
    
    if (filters.location) {
      result = result.filter(p => p.location.toLowerCase().includes(filters.location.toLowerCase()));
    }
    if (filters.beds) {
      result = result.filter(p => p.beds >= parseInt(filters.beds));
    }
    if (filters.minPrice) {
      result = result.filter(p => p.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      result = result.filter(p => p.price <= parseInt(filters.maxPrice));
    }
    if (filters.type) {
      result = result.filter(p => p.type.includes(filters.type));
    }

    setFilteredProps(result);
  }, [filters]);

  return (
    <div className="pt-36 pb-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Premium Properties</span>
        </h1>
        <p className="text-gray-600 mb-8">Discover {filteredProps.length} exceptional properties</p>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              <h3 className="font-bold text-lg mb-6 text-gray-800">Filters</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="Enter location"
                    value={filters.location}
                    onChange={(e) => setFilters({...filters, location: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bedrooms</label>
                  <select 
                    value={filters.beds}
                    onChange={(e) => setFilters({...filters, beds: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600"
                  >
                    <option value="">All</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Min Price (₹)</label>
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Max Price (₹)</label>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                  <select 
                    value={filters.type}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600"
                  >
                    <option value="">All Types</option>
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Penthouse">Penthouse</option>
                  </select>
                </div>

                <button
                  onClick={() => setFilters({ beds: '', minPrice: '', maxPrice: '', location: '', type: '' })}
                  className="w-full mt-6 py-2 text-emerald-600 font-bold hover:bg-emerald-50 rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Properties Grid/List */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">Showing {filteredProps.length} properties</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setView('grid')}
                  className={`p-2 rounded-lg ${view === 'grid' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 border-2 border-emerald-200'}`}
                >
                  ⊞
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`p-2 rounded-lg ${view === 'list' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 border-2 border-emerald-200'}`}
                >
                  ≡
                </button>
              </div>
            </div>

            {view === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProps.map((prop) => (
                  <div
                    key={prop.id}
                    onClick={() => {
                      setSelectedProperty(prop);
                      setCurrentPage('PropertyDetail');
                    }}
                    className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div 
                      className="h-48 group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundImage: prop.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    />
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-gray-800">{prop.title}</h3>
                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                          {prop.badge}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-emerald-600 mb-2">₹{(prop.price / 100000).toFixed(1)}L</p>
                      <p className="text-gray-600 text-sm mb-4 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {prop.location}
                      </p>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>🛏️ {prop.beds} Beds</span>
                        <span>🛁 {prop.baths} Baths</span>
                        <span>📐 {prop.area} sqft</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProps.map((prop) => (
                  <div
                    key={prop.id}
                    onClick={() => {
                      setSelectedProperty(prop);
                      setCurrentPage('PropertyDetail');
                    }}
                    className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex gap-6"
                  >
                    <div 
                      className="w-48 h-32 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundImage: prop.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{prop.title}</h3>
                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                          {prop.badge}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-emerald-600 mb-2">₹{(prop.price / 100000).toFixed(1)}L</p>
                      <p className="text-gray-600 text-sm mb-3 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {prop.location}
                      </p>
                      <div className="flex gap-6 text-sm text-gray-600">
                        <span>🛏️ {prop.beds} Beds</span>
                        <span>🛁 {prop.baths} Baths</span>
                        <span>📐 {prop.area} sqft</span>
                        <span>₹{prop.pricePerSqFt}/sqft</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listings;
