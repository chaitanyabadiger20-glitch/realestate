// src/pages/About.jsx
// About page with company story, stats, values, team, projects
// ORIGINAL APP.JSX LINES: 1246-1447 (About component)

import React, { useState, useEffect } from 'react';
import { values, teamMembers, projectGallery } from '../data/mockData';
import { bannerImages } from '../data/mockData';

const About = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  useEffect(() => {
    const interval1 = setInterval(() => {
      setCount1(prev => prev < 2847 ? prev + 50 : 2847);
    }, 20);
    return () => clearInterval(interval1);
  }, []);

  useEffect(() => {
    const interval2 = setInterval(() => {
      setCount2(prev => prev < 15 ? prev + 1 : 15);
    }, 100);
    return () => clearInterval(interval2);
  }, []);

  useEffect(() => {
    const interval3 = setInterval(() => {
      setCount3(prev => prev < 12000 ? prev + 200 : 12000);
    }, 20);
    return () => clearInterval(interval3);
  }, []);

  return (
    <div className="pt-0 pb-20 bg-gradient-to-b from-white via-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">About Verdant Homes</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Revolutionizing real estate by harmonizing luxury living with environmental consciousness.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Founded in 2009, Verdant Homes emerged with a revolutionary vision: to create luxury properties that don't compromise on environmental responsibility. What started as a small local initiative has blossomed into a multi-award-winning real estate company.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Every property we develop integrates sustainable practices, from rainwater harvesting systems to solar energy solutions. We believe that premium living and environmental stewardship are not mutually exclusive—they're essential partners.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Today, Verdant Homes stands as a beacon of change in the real estate industry, proving that luxury and sustainability can coexist beautifully.
            </p>
          </div>
          {/* <div className="space-y-4">
            <div 
              className="h-64 rounded-2xl shadow-lg"
              style={{ background: 'linear-gradient(135deg, #2d5016 0%, #4a8c2a 100%)' }}
            />
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="h-40 rounded-xl shadow-lg"
                style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #4a9d6f 100%)' }}
              />
              <div 
                className="h-40 rounded-xl shadow-lg"
                style={{ background: 'linear-gradient(135deg, #3d2817 0%, #8b5a3c 100%)' }}
              />
            </div>
          </div> */}
          <div className="space-y-4">

  {/* BIG IMAGE */}
  <div
    className="h-64 rounded-2xl shadow-lg bg-cover bg-center"
    style={{ backgroundImage: `url(${bannerImages.large})` }}
  />

  {/* SMALL IMAGES */}
  <div className="grid grid-cols-2 gap-4">

    <div
      className="h-40 rounded-xl shadow-lg bg-cover bg-center"
      style={{ backgroundImage: `url(${bannerImages.small1})` }}
    />

    <div
      className="h-40 rounded-xl shadow-lg bg-cover bg-center"
      style={{ backgroundImage: `url(${bannerImages.small2})` }}
    />

  </div>
</div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl shadow-2xl p-12 mb-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <p className="text-6xl font-bold text-white mb-2">{count1.toLocaleString()}</p>
              <p className="text-xl text-white/90">Premium Properties Delivered</p>
              <p className="text-sm text-white/75 mt-2">Across 25+ prime locations</p>
            </div>
            <div className="text-center">
              <p className="text-6xl font-bold text-white mb-2">{count2}+</p>
              <p className="text-xl text-white/90">Years of Excellence</p>
              <p className="text-sm text-white/75 mt-2">Industry-leading track record</p>
            </div>
            <div className="text-center">
              <p className="text-6xl font-bold text-white mb-2">{(count3 / 1000).toFixed(0)}K+</p>
              <p className="text-xl text-white/90">Happy Customers</p>
              <p className="text-sm text-white/75 mt-2">Trust & satisfaction guarantee</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <p className="text-5xl mb-4">{value.icon}</p>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {teamMembers.map((leader, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                <div 
                  className="h-48"
                  style={{ backgroundImage: leader.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800">{leader.name}</h3>
                  <p className="text-emerald-600 font-semibold mb-2">{leader.role}</p>
                  <p className="text-gray-600 text-sm">{leader.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Image Gallery Section */}
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectGallery.map((img, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl h-64 shadow-lg hover:shadow-2xl transition-all">
                <div 
                  className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-bold">Premium Property #{idx + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
