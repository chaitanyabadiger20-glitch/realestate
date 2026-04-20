// src/pages/Contact.jsx
// Contact page with form, contact info, and branch locations
// ORIGINAL APP.JSX LINES: 1450-1667 (Contact component)

import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { branches } from '../data/mockData';

const Contact = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="pt-0 pb-20 bg-gradient-to-b from-white via-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold mb-2 text-center">
          <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Get In Touch</span>
        </h1>
        <p className="text-gray-600 text-center mb-12">We're here to help. Reach out anytime.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-25 mb-12">
          {/* Contact Info Cards */}
          <div className="bg-gray rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
            <Phone className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Call Us</h3>
            <p className="text-gray-600 mb-4">Available Monday - Saturday, 9AM - 6PM</p>
            <p className="text-emerald-600 font-bold text-lg">+91 98765 43210</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
            <Mail className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Email Us</h3>
            <p className="text-gray-600 mb-4">We'll respond within 24 hours</p>
            <p className="text-emerald-600 font-bold text-lg">info@verdanthomes.com</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
            <Clock className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Office Hours</h3>
            <p className="text-gray-600">Mon - Fri: 9:00 AM - 7:00 PM</p>
            <p className="text-gray-600">Sat: 10:00 AM - 5:00 PM</p>
            <p className="text-gray-600">Sun: Closed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                    placeholder="Your email"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                    placeholder="Your phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors resize-none"
                  placeholder="Tell us more..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Branches */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Visit Our Offices</h2>
            
            {branches.map((branch, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{branch.location}</h3>
                <a
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-gray-600 mb-2 flex items-start gap-3 hover:text-emerald-600"
>
  <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
  <span className="hover:underline">
    {branch.address}
  </span>
</a>
                <p className="text-gray-600 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-600" />
                  {branch.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style >{`
        textarea::placeholder {
          color: #ccc;
        }
      `}</style>
    </div>
  );
};

export default Contact;
