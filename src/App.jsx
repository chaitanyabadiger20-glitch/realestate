import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Listings from './pages/Listings';
import PropertyDetail from './pages/PropertyDetail';
import Agents from './pages/Agents';
import Calculator from './pages/Calculator';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('Home');
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* GLOBAL STYLES */}
      <style>{`
        * {
          margin: 5px;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: white;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: #4a9d6f;
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #2d7a5a;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slideIn {
          animation: slideIn 0.6s ease-out;
        }
      `}</style>

      {/* NAVBAR */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* NAVBAR SPACER - IMPORTANT! */}
      <div className="h-10"></div>

      {/* PAGES */}
      <main className="flex-1">
        {currentPage === 'Home' && (
          <Home
            setCurrentPage={setCurrentPage}
            setSelectedProperty={setSelectedProperty}
          />
        )}

        {currentPage === 'Listings' && (
          <Listings
            setCurrentPage={setCurrentPage}
            setSelectedProperty={setSelectedProperty}
          />
        )}

        {currentPage === 'PropertyDetail' && selectedProperty && (
          <PropertyDetail
            selectedProperty={selectedProperty}
            setCurrentPage={setCurrentPage}
          />
        )}

        {currentPage === 'Agents' && <Agents />}

        {currentPage === 'Calculator' && <Calculator />}

        {currentPage === 'About' && <About />}

        {currentPage === 'Contact' && (
          <Contact setCurrentPage={setCurrentPage} />
        )}
      </main>

      {/* FOOTER */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}