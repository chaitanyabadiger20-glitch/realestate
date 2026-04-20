// // src/pages/Home.jsx
// // Home page with hero, search, featured properties, testimonials, gallery

// import React, { useState } from 'react';
// import { ChevronRight, MapPin, DollarSign, Search, Leaf, Wifi, Zap, Star, ArrowRight } from 'lucide-react';
// import { properties, testimonials, galleryImages, features } from '../data/mockData';

// const Home = ({ setCurrentPage, setSelectedProperty }) => {
//   const [searchLocation, setSearchLocation] = useState('');
//   const [propertyType, setPropertyType] = useState('');
//   const [budget, setBudget] = useState('');

//   const handleSearch = () => {
//     setCurrentPage('Listings');
//   };

//   return (
//     <div className="bg-gradient-to-b from-white via-emerald-50 to-white">
//       {/* Hero Section */}
//       <div className="relative overflow-hidden pt-12">
//         <div className="absolute inset-0 opacity-10 pointer-events-none">
//           <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
//           <div className="absolute top-40 right-20 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
//           <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
//         </div>

//         <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-24 text-center">
//           <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fadeInUp">
//             <span className="bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-600 bg-clip-text text-transparent">Find Your</span>
//             <br />
//             <span className="bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">Perfect Haven</span>
//           </h1>
          
//           <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.2s forwards'}}>
//             Discover luxury properties harmoniously designed with nature. Where modern living meets environmental consciousness.
//           </p>

//           {/* Search Panel */}
//           <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-5xl mx-auto mb-24 animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.4s forwards'}}>
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
//                 <div className="relative">
//                   <MapPin className="absolute left-3 top-3 w-5 h-5 text-emerald-600" />
//                   <input
//                     type="text"
//                     placeholder="Enter location"
//                     value={searchLocation}
//                     onChange={(e) => setSearchLocation(e.target.value)}
//                     className="w-full pl-10 pr-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Property Type</label>
//                 <select 
//                   value={propertyType}
//                   onChange={(e) => setPropertyType(e.target.value)}
//                   className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
//                 >
//                   <option value="">All Types</option>
//                   <option value="Villa">Villa</option>
//                   <option value="Apartment">Apartment</option>
//                   <option value="Penthouse">Penthouse</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Max Budget</label>
//                 <div className="relative">
//                   <DollarSign className="absolute left-3 top-3 w-5 h-5 text-emerald-600" />
//                   <input
//                     type="number"
//                     placeholder="Enter budget"
//                     value={budget}
//                     onChange={(e) => setBudget(e.target.value)}
//                     className="w-full pl-10 pr-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="flex items-end">
//                 <button
//                   onClick={handleSearch}
//                   className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
//                 >
//                   <Search className="w-5 h-5" />
//                   Search
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
//             <div className="bg-white/80 backdrop-blur p-8 rounded-xl animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.5s forwards'}}>
//               <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">2,847</p>
//               <p className="text-gray-600 mt-2">Premium Properties</p>
//             </div>
//             <div className="bg-white/80 backdrop-blur p-8 rounded-xl animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.6s forwards'}}>
//               <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">15+</p>
//               <p className="text-gray-600 mt-2">Years of Excellence</p>
//             </div>
//             <div className="bg-white/80 backdrop-blur p-8 rounded-xl animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.7s forwards'}}>
//               <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">12K+</p>
//               <p className="text-gray-600 mt-2">Happy Customers</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Featured Properties Preview */}
//       <div className="max-w-7xl mx-auto px-4 py-32">
//         <h2 className="text-4xl font-bold text-center mb-12">
//           <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Featured Selections</span>
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {properties.slice(0, 3).map((prop, idx) => (
//             <div key={prop.id} className="group cursor-pointer animate-fadeInUp opacity-0" style={{animation: `fadeInUp 0.8s ease-out ${0.8 + idx * 0.1}s forwards`}}>
//               <div className="relative overflow-hidden rounded-2xl h-64 mb-4 group-hover:shadow-2xl transition-all duration-500">
//                 <div 
//                   className="w-full h-full group-hover:scale-110 transition-transform duration-500"
//                   style={{ backgroundImage: prop.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
//                   <button
//                     onClick={() => {
//                       setSelectedProperty(prop);
//                       setCurrentPage('PropertyDetail');
//                     }}
//                     className="w-full bg-white text-emerald-600 py-2 rounded-lg font-bold hover:bg-emerald-50 transition-colors"
//                   >
//                     View Details →
//                   </button>
//                 </div>
//                 <div className="absolute top-4 right-4">
//                   <span className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-4 py-2 rounded-full text-sm font-bold">
//                     {prop.badge}
//                   </span>
//                 </div>
//               </div>
//               <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-700 transition-colors">{prop.title}</h3>
//               <p className="text-emerald-600 font-bold text-lg mb-2">₹{(prop.price / 100000).toFixed(1)}L</p>
//               <p className="text-gray-600 text-sm flex items-center gap-1">
//                 <MapPin className="w-4 h-4" />
//                 {prop.location}
//               </p>
//             </div>
//           ))}
//         </div>

//         <div className="text-center mt-12">
//           <button
//             onClick={() => setCurrentPage('Listings')}
//             className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-8 py-4 rounded-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
//           >
//             Explore All Properties
//             <ArrowRight className="w-5 h-5" />
//           </button>
//         </div>
//       </div>

//       {/* Testimonials Section */}
//       <div className="max-w-7xl mx-auto px-4 py-32">
//         <h2 className="text-4xl font-bold text-center mb-12">
//           <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">What Our Clients Say</span>
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {testimonials.map((testimonial, idx) => (
//             <div key={idx} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
//               <div className="flex items-center gap-4 mb-6">
//                 <div 
//                   className="w-16 h-16 rounded-full"
//                   style={{ background: testimonial.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
//                 />
//                 <div>
//                   <h4 className="font-bold text-lg text-gray-800">{testimonial.name}</h4>
//                   <p className="text-emerald-600 text-sm">{testimonial.role}</p>
//                 </div>
//               </div>
//               <div className="flex gap-1 mb-4">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//                 ))}
//               </div>
//               <p className="text-gray-600 italic">"{testimonial.text}"</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Gallery Section */}
//       <div className="max-w-7xl mx-auto px-4 py-32">
//         <h2 className="text-4xl font-bold text-center mb-12">
//           <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Property Gallery</span>
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {galleryImages.map((img, idx) => (
//             <div key={idx} className="group relative overflow-hidden rounded-2xl h-48 shadow-lg hover:shadow-2xl transition-all">
//               <div 
//                 className="w-full h-full group-hover:scale-110 transition-transform duration-500"
//                 style={{ backgroundImage: `url('${img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Why Choose Us Section */}
//       <div className="bg-gradient-to-r from-emerald-50 to-green-50 py-32">
//         <div className="max-w-7xl mx-auto px-4">
//           <h2 className="text-4xl font-bold text-center mb-12">
//             <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Why Choose Verdant Homes</span>
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {features.map((feature, idx) => (
//               <div key={idx} className="text-center">
//                 <p className="text-6xl mb-4">{feature.icon}</p>
//                 <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
//                 <p className="text-gray-600">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Featured Banner Section */}
//       <div className="max-w-7xl mx-auto px-4 py-32">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//           <div>
//             <h2 className="text-4xl font-bold mb-6 text-gray-800">Luxury Living Redefined</h2>
//             <p className="text-lg text-gray-600 mb-4">
//               Discover a lifestyle where nature and modern luxury coexist. Every property is a masterpiece designed with your well-being in mind.
//             </p>
//             <ul className="space-y-3 mb-8">
//               <li className="flex items-center gap-3 text-gray-700">
//                 <Leaf className="w-5 h-5 text-emerald-600" />
//                 Sustainable Architecture
//               </li>
//               <li className="flex items-center gap-3 text-gray-700">
//                 <Wifi className="w-5 h-5 text-emerald-600" />
//                 Smart Home Technology
//               </li>
//               <li className="flex items-center gap-3 text-gray-700">
//                 <Zap className="w-5 h-5 text-emerald-600" />
//                 Energy Efficient Systems
//               </li>
//             </ul>
//             <button
//               onClick={() => setCurrentPage('Listings')}
//               className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-8 py-4 rounded-lg font-bold hover:shadow-xl transition-all"
//             >
//               View All Properties →
//             </button>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div 
//               className="h-64 rounded-2xl shadow-lg"
//               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
//             />
//             <div 
//               className="h-64 rounded-2xl shadow-lg"
//               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
//             />
//             <div 
//               className="h-64 rounded-2xl shadow-lg"
//               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
//             />
//             <div 
//               className="h-64 rounded-2xl shadow-lg"
//               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687645-6be0ce8b7cf0?w=500&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Newsletter Section */}
//       <div className="bg-gradient-to-r from-emerald-600 to-green-600 py-16 rounded-3xl max-w-7xl mx-auto mx-4 mb-20">
//         <div className="text-center">
//           <h2 className="text-3xl font-bold text-white mb-4">Stay Updated with New Listings</h2>
//           <p className="text-white/90 mb-6">Get notified about premium properties before they hit the market</p>
//           <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto px-4">
//             <input 
//               type="email" 
//               placeholder="Enter your email" 
//               className="flex-1 px-4 py-3 rounded-lg focus:outline-none"
//             />
//             <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-all">
//               Subscribe
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;


// src/pages/Home.jsx
// Home page with hero, search, featured properties, testimonials, gallery

import React, { useState } from 'react';
import { ChevronRight, MapPin, DollarSign, Search, Leaf, Wifi, Zap, Star, ArrowRight } from 'lucide-react';
import { properties, testimonials, galleryImages, features } from '../data/mockData';

const Home = ({ setCurrentPage, setSelectedProperty }) => {
  const [searchLocation, setSearchLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');

  const handleSearch = () => {
    setCurrentPage('Listings');
  };

  return (
    <div className="bg-gradient-to-b from-white via-emerald-50 to-white">
      
      <div className="space-y-32">

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fadeInUp">
            <span className="bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-600 bg-clip-text text-transparent">Find Your</span>
            <br />
            <span className="bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">Perfect Haven</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.2s forwards'}}>
            Discover luxury properties harmoniously designed with nature. Where modern living meets environmental consciousness.
          </p>

          {/* Search Panel */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-50 max-w-5xl mx-auto mb-24 animate-fadeInUp opacity-0" style={{animation: 'fadeInUp 0.8s ease-out 0.4s forwards'}}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-50">
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-20">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-emerald-600" />
                  <input
                    type="text"
                    placeholder="Enter location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Property Type</label>
                <select 
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                >
                  <option value="">All Types</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Penthouse">Penthouse</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Max Budget</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 w-5 h-5 text-emerald-600" />
                  <input
                    type="number"
                    placeholder="Enter budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleSearch}
                  className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>

            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/80 backdrop-blur p-8 rounded-xl">
              <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">2,847</p>
              <p className="text-gray-600 mt-2">Premium Properties</p>
            </div>

            <div className="bg-white/80 backdrop-blur p-8 rounded-xl">
              <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">15+</p>
              <p className="text-gray-600 mt-2">Years of Excellence</p>
            </div>

            <div className="bg-white/80 backdrop-blur p-8 rounded-xl">
              <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">12K+</p>
              <p className="text-gray-600 mt-2">Happy Customers</p>
            </div>
          </div>

        </div>
      </div>

      {/* Featured Properties Preview */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Featured Selections</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.slice(0, 3).map((prop, idx) => (
            <div key={prop.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl h-64 mb-4 group-hover:shadow-2xl transition-all duration-500">
                <div 
                  className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: prop.image, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">What Our Clients Say</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full" />
                <div>
                  <h4 className="font-bold text-lg text-gray-800">{testimonial.name}</h4>
                  <p className="text-emerald-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Property Gallery</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="relative overflow-hidden rounded-2xl h-48 shadow-lg">
              <div 
                className="w-full h-full"
                style={{ backgroundImage: `url('${img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gradient-to-r from-emerald-50 to-green-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">Why Choose Verdant Homes</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center">
                <p className="text-6xl mb-4">{feature.icon}</p>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Luxury Living Redefined</h2>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 py-16 rounded-3xl max-w-7xl mx-auto mx-4 mb-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated with New Listings</h2>
        </div>
      </div>

      </div>
    </div>
  );
};

export default Home;