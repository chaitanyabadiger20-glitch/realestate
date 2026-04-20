// src/pages/PropertyDetail.jsx
// Single property detail page with image carousel, tabs, and agent card
// ORIGINAL APP.JSX LINES: 883-1082 (PropertyDetail component)

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Home, MapPin, Phone, Star, Leaf } from 'lucide-react';

const PropertyDetail = ({ selectedProperty, setCurrentPage }) => {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  if (!selectedProperty) return null;

  const nextImage = () => {
    setCurrentImageIdx((prev) => (prev + 1) % selectedProperty.images.length);
  };

  const prevImage = () => {
    setCurrentImageIdx((prev) => (prev - 1 + selectedProperty.images.length) % selectedProperty.images.length);
  };

  return (
    <div className="pt-36 pb-20 bg-gradient-to-b from-white via-emerald-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <button
          onClick={() => setCurrentPage('Listings')}
          className="mb-6 text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Listings
        </button>

        {/* Image Carousel */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-96 md:h-[500px] group">
          <div 
            className="w-full h-full transition-all duration-500"
            style={{ backgroundImage: selectedProperty.images[currentImageIdx], backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
          
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full hover:bg-white transition-all transform hover:scale-110 shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-emerald-600" />
          </button>
          
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full hover:bg-white transition-all transform hover:scale-110 shadow-lg"
          >
            <ChevronRight className="w-6 h-6 text-emerald-600" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {selectedProperty.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIdx(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImageIdx ? 'bg-white w-6' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Title & Price */}
            <div className="mb-8">
              <h1 className="text-5xl font-bold text-gray-800 mb-2">{selectedProperty.title}</h1>
              <p className="text-gray-600 flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-emerald-600" />
                {selectedProperty.location}
              </p>
              <p className="text-4xl font-bold text-emerald-600">₹{(selectedProperty.price / 100000).toFixed(1)}L</p>
              <p className="text-gray-600 text-sm mt-2">₹{selectedProperty.pricePerSqFt}/sqft</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b-2 border-emerald-200">
              {['overview', 'amenities', 'floorplan', 'description'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-6 font-bold capitalize transition-all ${
                    activeTab === tab
                      ? 'text-emerald-600 border-b-2 border-emerald-600 -mb-2'
                      : 'text-gray-600 hover:text-emerald-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Bedrooms</p>
                    <p className="text-3xl font-bold text-emerald-600">{selectedProperty.beds}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Bathrooms</p>
                    <p className="text-3xl font-bold text-emerald-600">{selectedProperty.baths}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Area</p>
                    <p className="text-3xl font-bold text-emerald-600">{selectedProperty.area} sqft</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Type</p>
                    <p className="text-lg font-bold text-emerald-600">{selectedProperty.type}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'amenities' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedProperty.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl">
                      <Leaf className="w-6 h-6 text-emerald-600" />
                      <span className="font-semibold text-gray-800">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'floorplan' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <p className="text-lg text-gray-600 mb-4">{selectedProperty.floorPlan}</p>
                <div className="bg-emerald-50 rounded-xl h-96 flex items-center justify-center">
                  <div className="text-center">
                    <Home className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                    <p className="text-gray-600 font-semibold">Interactive 3D floor plan coming soon</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'description' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <p className="text-lg text-gray-700 leading-relaxed">{selectedProperty.description}</p>
              </div>
            )}
          </div>

          {/* Sidebar - Agent Card */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">
              <h3 className="font-bold text-xl mb-6">Property Details</h3>

              {/* Agent Card */}
              <div className="mb-8 pb-8 border-b-2 border-emerald-200">
                <p className="text-sm text-gray-600 mb-4 font-semibold">Listing Agent</p>
                <div 
                  className="w-20 h-20 rounded-full mb-4"
                  style={{ background: 'linear-gradient(135deg, #2d5016 0%, #4a8c2a 100%)' }}
                />
                <h4 className="text-xl font-bold text-gray-800">{selectedProperty.agent.name}</h4>
                <div className="flex items-center gap-1 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">{selectedProperty.agent.rating}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">✓ Verified Agent • 5 years experience</p>
                
                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Call Agent
                  </button>
                  <button className="w-full border-2 border-emerald-600 text-emerald-600 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-all">
                    Schedule Visit
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <button className="w-full py-3 text-emerald-600 font-bold hover:bg-emerald-50 rounded-lg transition-colors">
                  ❤️ Save Property
                </button>
                <button className="w-full py-3 text-emerald-600 font-bold hover:bg-emerald-50 rounded-lg transition-colors">
                  📧 Email Details
                </button>
                <button className="w-full py-3 text-emerald-600 font-bold hover:bg-emerald-50 rounded-lg transition-colors">
                  🔗 Share Property
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
