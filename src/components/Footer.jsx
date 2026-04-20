
import React from 'react';

const Footer = ({ setCurrentPage }) => {
  return (
    <footer className="bg-gradient-to-r from-emerald-900 to-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-lg mb-4">Verdant Homes</h4>
            <p className="text-emerald-200 text-sm">Premium sustainable living for the conscious homeowner.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-emerald-200">
              <li><button onClick={() => setCurrentPage('Listings')} className="hover:text-white transition-colors">Browse Properties</button></li>
              <li><button onClick={() => setCurrentPage('Agents')} className="hover:text-white transition-colors">Our Agents</button></li>
              <li><button onClick={() => setCurrentPage('About')} className="hover:text-white transition-colors">About Us</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-emerald-200">
              <li><button onClick={() => setCurrentPage('Calculator')} className="hover:text-white transition-colors">EMI Calculator</button></li>
              <li><button onClick={() => setCurrentPage('Contact')} className="hover:text-white transition-colors">Contact Us</button></li>
              <li className="hover:text-white transition-colors cursor-pointer">Schedule Tour</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4 text-sm">
  <a
    href="https://www.facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-emerald-300 transition-colors"
  >
    Facebook
  </a>

  <a
    href="https://www.instagram.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-emerald-300 transition-colors"
  >
    Instagram
  </a>

  <a
    href="https://twitter.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-emerald-300 transition-colors"
  >
    Twitter
  </a>
</div>
          </div>
        </div>
        
        <div className="border-t border-emerald-800 pt-8 text-center text-sm text-emerald-200">
          <p>&copy; 2024 Verdant Homes. All rights reserved. | Building sustainable futures, one property at a time.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
