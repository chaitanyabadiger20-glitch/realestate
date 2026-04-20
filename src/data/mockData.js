// ============================================================================
// MOCK DATA - Nature-Inspired Property Listings
// ============================================================================
export const properties = [
  {
    id: 1,
    title: "Serene Valley Estate",
    price: 8500000,
    location: "Green Hills, Bengaluru",
    beds: 4,
    baths: 3,
    area: 3500,
    image: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80')",
    images: ["url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')", "url('https://images.unsplash.com/photo-1540932239986-310128078ceb?w=1000&q=80')"],
    type: "Luxury Villa",
    badge: "Featured",
    amenities: ["Pool", "Garden", "Gym", "Library", "Wine Cellar", "Solar Panels"],
    description: "Nestled within lush greenery, this sprawling villa offers an unparalleled connection to nature. Every room captures natural light and views of manicured gardens with native flora.",
    agent: { name: "Aria Sharma", phone: "+91 98765 43210", rating: 4.8 },
    floorPlan: "3D floor plan available upon request",
    pricePerSqFt: 243
  },
  {
    id: 2,
    title: "Botanical Garden Residence",
    price: 6200000,
    location: "Whitefield, Bengaluru",
    beds: 3,
    baths: 2,
    area: 2200,
    image: "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80')",
    images: ["url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000&q=80')", "url('https://images.unsplash.com/photo-1576941089067-2de3dd663e4a?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80')"],
    type: "Contemporary Home",
    badge: "Hot Deal",
    amenities: ["Private Garden", "Smart Home", "EV Charging", "Rainwater Harvesting", "Meditation Deck"],
    description: "A modern sanctuary with organic architecture that blends seamlessly with the surrounding botanical landscape. Featuring sustainable materials and eco-friendly systems.",
    agent: { name: "Rohan Desai", phone: "+91 98765 43211", rating: 4.9 },
    floorPlan: "Floor plan included",
    pricePerSqFt: 282
  },
  {
    id: 3,
    title: "Mahogany Forest Retreat",
    price: 12500000,
    location: "Koramangala, Bengaluru",
    beds: 5,
    baths: 4,
    area: 4800,
    image: "url('https://tse3.mm.bing.net/th/id/OIP.Gs1CWePX3QEmvurH6mVvogHaE8?pid=Api&h=220&P=0')",
    images: ["url('https://tse3.mm.bing.net/th/id/OIP.ZBD_rYHAUiAVPD8YNDl75AHaE4?pid=Api&h=220&P=0')", "url('https://images.unsplash.com/photo-1606508160384-f7f69ed9c5a1?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')"],
    type: "Palace Villa",
    badge: "Premium",
    amenities: ["Infinity Pool", "Home Theater", "Golf Course", "Tennis Court", "Observatory"],
    description: "An opulent masterpiece surrounded by vintage mahogany trees and landscaped gardens. This estate represents the pinnacle of luxury living in harmony with nature.",
    agent: { name: "Priya Saxena", phone: "+91 98765 43212", rating: 5.0 },
    floorPlan: "Full 3D tour available",
    pricePerSqFt: 260
  },
  {
    id: 4,
    title: "Riverside Eco-Haven",
    price: 5200000,
    location: "Indiranagar, Bengaluru",
    beds: 2,
    baths: 2,
    area: 1400,
    image: "url('https://tse3.mm.bing.net/th/id/OIP.hrfN1V6wks3-dtwqWViUwgHaE7?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600047910116-f6b3d92b82fc?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600573472550-8090b5e9cb00?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')"],
    type: "Modern Apartment",
    badge: "New",
    amenities: ["River View", "Yoga Studio", "Community Garden", "Water Purification"],
    description: "Perfectly positioned overlooking the serene riverside landscape. Designed for eco-conscious urban dwellers seeking peaceful living without compromise.",
    agent: { name: "Vikram Patel", phone: "+91 98765 43213", rating: 4.7 },
    floorPlan: "2D plan included",
    pricePerSqFt: 371
  },
  {
    id: 5,
    title: "Lavender Fields Manor",
    price: 7800000,
    location: "Sarjapur, Bengaluru",
    beds: 3,
    baths: 2.5,
    area: 2600,
    image: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80')",
    images: ["url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600573472550-8090b5e9cb00?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80')"],
    type: "Farm Villa",
    badge: "Exclusive",
    amenities: ["Organic Farm", "Wellness Spa", "Herbal Garden", "Natural Spring"],
    description: "Surrounded by lavender fields and fruit orchards. A tranquil retreat that offers farming experience with modern luxury amenities.",
    agent: { name: "Neha Gupta", phone: "+91 98765 43214", rating: 4.8 },
    floorPlan: "Agricultural layout available",
    pricePerSqFt: 300
  },
  {
    id: 6,
    title: "Cedar Haven Penthouse",
    price: 21000000,
    location: "Bangalore Downtown, Bengaluru",
    beds: 4,
    baths: 3.5,
    area: 5500,
    image: "url('https://tse2.mm.bing.net/th/id/OIP.Lmdp0yY2NS3vE1vMAbE-iwHaE8?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600607687645-6be0ce8b7cf0?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600573472550-8090b5e9cb00?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')"],
    type: "Luxury Penthouse",
    badge: "Iconic",
    amenities: ["360° Views", "Private Elevator", "Helipad Access", "Rooftop Garden"],
    description: "An architectural marvel at the pinnacle of the city. Panoramic vistas of nature and cityscape combined with uncompromising luxury.",
    agent: { name: "Aditya Kumar", phone: "+91 98765 43215", rating: 4.9 },
    floorPlan: "Complete documentation available",
    pricePerSqFt: 382
  },
  {
    id: 7,
    title: "Emerald Springs Estate",
    price: 9500000,
    location: "Sarjapur Road, Bengaluru",
    beds: 4,
    baths: 3,
    area: 3800,
    image: "url('https://tse4.mm.bing.net/th/id/OIF.leVrfbJw7IGNr1xlUOL2fA?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')", "url('https://images.unsplash.com/photo-1576941089067-2de3dd663e4a?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80')"],
    type: "Luxury Villa",
    badge: "Popular",
    amenities: ["Infinity Pool", "Guest House", "Gym", "Library", "Wine Cellar"],
    description: "A breathtaking villa surrounded by lush gardens and natural springs. Perfect for those seeking luxury with nature.",
    agent: { name: "Aria Sharma", phone: "+91 98765 43210", rating: 4.8 },
    floorPlan: "Interactive 3D available",
    pricePerSqFt: 250
  },
  {
    id: 8,
    title: "Mountain Peak Residence",
    price: 11000000,
    location: "Nandi Hills, Bengaluru",
    beds: 5,
    baths: 4,
    area: 4200,
    image: "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80')",
    images: ["url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600607687645-6be0ce8b7cf0?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600047910116-f6b3d92b82fc?w=1000&q=80')"],
    type: "Mountain Villa",
    badge: "Rare",
    amenities: ["Panoramic Views", "Helipad", "Security Room", "Hydroponics Farm"],
    description: "Perched on hills with 360° views of the surrounding landscape. An exclusive retreat for the discerning homeowner.",
    agent: { name: "Rohan Desai", phone: "+91 98765 43211", rating: 4.9 },
    floorPlan: "Full documentation",
    pricePerSqFt: 262
  },
  {
    id: 9,
    title: "Sunlit Urban Sanctuary",
    price: 6800000,
    location: "Bellandur, Bengaluru",
    beds: 3,
    baths: 2,
    area: 2100,
    image: "url('https://tse1.mm.bing.net/th/id/OIP.8hG-ifq4QRz5IopgBbjgpwHaEO?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600573472550-8090b5e9cb00?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600607687645-6be0ce8b7cf0?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')"],
    type: "Contemporary Apartment",
    badge: "Trending",
    amenities: ["Rooftop Terrace", "Co-working Space", "Yoga Studio", "Solar Power"],
    description: "Modern apartment in a vibrant neighborhood with excellent connectivity and amenities.",
    agent: { name: "Priya Saxena", phone: "+91 98765 43212", rating: 5.0 },
    floorPlan: "Ready available",
    pricePerSqFt: 324
  },
  {
    id: 10,
    title: "Tranquil Garden Villa",
    price: 7200000,
    location: "Marathahalli, Bengaluru",
    beds: 3,
    baths: 2.5,
    area: 2500,
    image: "url('https://tse1.mm.bing.net/th/id/OIP.x9MpiLAfUBbonhqu11pwOAHaEK?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')", "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000&q=80')"],
    type: "Garden Villa",
    badge: "Updated",
    amenities: ["Private Garden", "Swimming Pool", "Smart Home", "Natural Lighting"],
    description: "A peaceful villa retreat with extensive gardens and water features for the perfect family home.",
    agent: { name: "Vikram Patel", phone: "+91 98765 43213", rating: 4.7 },
    floorPlan: "2D & 3D available",
    pricePerSqFt: 288
  },
  {
    id: 11,
    title: "Emerald Court Luxury Apartments",
    price: 5800000,
    location: "Indiranagar, Bengaluru",
    beds: 2,
    baths: 2,
    area: 1600,
    image: "url('https://tse2.mm.bing.net/th/id/OIP.aHLp9c9m574haiIHGvyLIgHaE7?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600047910116-f6b3d92b82fc?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600573472550-8090b5e9cb00?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80')"],
    type: "Luxury Apartment",
    badge: "Verified",
    amenities: ["Concierge Service", "Parking", "Gym", "Lounge"],
    description: "Premium apartments with world-class amenities and green spaces for an elevated urban lifestyle.",
    agent: { name: "Neha Gupta", phone: "+91 98765 43214", rating: 4.8 },
    floorPlan: "Virtual tour available",
    pricePerSqFt: 363
  },
  {
    id: 12,
    title: "Summit Sky Penthouse",
    price: 18500000,
    location: "Whitefield, Bengaluru",
    beds: 4,
    baths: 3,
    area: 5000,
    image: "url('https://tse3.mm.bing.net/th/id/OIP.cXhy4ju1ZwsCl-rpIpEgSQHaDt?pid=Api&h=220&P=0')",
    images: ["url('https://images.unsplash.com/photo-1600607687645-6be0ce8b7cf0?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600573472550-8090b5e9cb00?w=1000&q=80')", "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80')"],
    type: "Penthouse",
    badge: "Luxury",
    amenities: ["Infinity Pool", "Panoramic Views", "Home Automation", "Private Terrace"],
    description: "Elegant penthouse with premium finishes and breathtaking city views from every angle.",
    agent: { name: "Aditya Kumar", phone: "+91 98765 43215", rating: 4.9 },
    floorPlan: "Complete documentation",
    pricePerSqFt: 370
  }
];

export const agents = [
  { id: 1, name: "Aria Sharma", listings: 24, rating: 4.8, image: "url('https://tse4.mm.bing.net/th/id/OIP.CyXKyvpiZT8SqysJeFYjIQAAAA?pid=Api&h=220&P=0')", phone: "+91 98765 43210", experience: "8 years", specialty: "Luxury Villas" },
  { id: 2, name: "Rohan Desai", listings: 31, rating: 4.9, image: "url('https://tse1.mm.bing.net/th/id/OIP.43WfIT7EDL_-J_PohETUGQHaLH?pid=Api&h=220&P=0')", phone: "+91 98765 43211", experience: "10 years", specialty: "Eco Homes" },
  { id: 3, name: "Priya Saxena", listings: 42, rating: 5.0, image: "url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80')", phone: "+91 98765 43212", experience: "12 years", specialty: "Premium Properties" },
  { id: 4, name: "Vikram Patel", listings: 28, rating: 4.7, image: "url('http://i1.rgstatic.net/ii/profile.image/272203103076355-1441909685345_Q512/Vikram-Patil-13.jpg')", phone: "+91 98765 43213", experience: "9 years", specialty: "Urban Apartments" },
  { id: 5, name: "Neha Gupta", listings: 19, rating: 4.8, image: "url('https://tse1.mm.bing.net/th/id/OIP.Hkl2-tV6dDnGsr3M-fT0ZQHaE8?pid=Api&h=220&P=0')", phone: "+91 98765 43214", experience: "6 years", specialty: "Farm Properties" },
  { id: 6, name: "Aditya Kumar", listings: 37, rating: 4.9, image: "url('https://tse2.mm.bing.net/th/id/OIP.JontZxkJBR0bED31mNJGxQHaEc?pid=Api&h=220&P=0')", phone: "+91 98765 43215", experience: "11 years", specialty: "Penthouses" },
];

export const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Home Buyer",
    rating: 5,
    text: "Amazing experience! Found my dream home.",
    image: "url('https://randomuser.me/api/portraits/men/1.jpg')"
  },
  {
    name: "Priya Patel",
    role: "Property Investor",
    rating: 5,
    text: "Best investment decision. Excellent support team.",
    image: "url('https://randomuser.me/api/portraits/women/2.jpg')"
  },
  {
    name: "Vikram Singh",
    role: "Home Buyer",
    rating: 5,
    text: "Professional service, found perfect home quickly.",
    image: "url('https://randomuser.me/api/portraits/men/3.jpg')"
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
  "https://tse2.mm.bing.net/th/id/OIP.XbreW-rLViq3O48rtcYeLQHaE8?pid=Api&h=220&P=0",
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
];

export const features = [
  { icon: "🌿", title: "Eco Friendly", desc: "Sustainable homes" },
  { icon: "⚡", title: "Smart Tech", desc: "Modern automation" },
  { icon: "🏡", title: "Premium Living", desc: "Luxury lifestyle" }
];

export const navItems = [
  'Home',
  'Listings',
  'Agents',
  'Calculator',
  'About',
  'Contact'
];

export const values = [
  { icon: "🌿", title: "Sustainability", desc: "Eco-friendly construction and green living." },
  { icon: "🏡", title: "Quality", desc: "Premium materials and superior design." },
  { icon: "⚡", title: "Innovation", desc: "Smart homes with modern technology." }
];

export const teamMembers = [
  {
    name: "Aria Sharma",
    role: "CEO",
    desc: "Visionary leader with 10+ years in real estate.",
    image: "url('https://tse2.mm.bing.net/th/id/OIP.yhp7m9yyufVIWIsZ_4GbwgHaHa?pid=Api&h=220&P=0')"
  },
  {
    name: "Rohan Desai",
    role: "CTO",
    desc: "Expert in smart housing technologies.",
    image: "url('https://tse3.mm.bing.net/th/id/OIP.ocEXrSo5wXZL1_S90IrEvgHaJQ?pid=Api&h=220&P=0')"
  },
  {
    name: "Priya Saxena",
    role: "Head of Design",
    desc: "Designing sustainable luxury homes.",
    image: "url('https://tse4.mm.bing.net/th/id/OIP.wnNfvKRH9kbWDJ2Vkois3AHaHa?pid=Api&h=220&P=0')"
  }
];

export const projectGallery = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
  "https://tse1.mm.bing.net/th/id/OIP.hvEZxvrA9t1EA5kDgWwuOgHaHa?pid=Api&h=220&P=0",
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
];

export const branches = [
  {
    location: "Bengaluru",
    address: "MG Road, Bengaluru, Karnataka",
    phone: "+91 98765 40001",
    email: "blr@verdanthomes.com",
    hours: "Mon - Sat: 9AM - 7PM"
  },
  {
    location: "Mumbai",
    address: "Bandra West, Mumbai, Maharashtra",
    phone: "+91 98765 40002",
    email: "mum@verdanthomes.com",
    hours: "Mon - Sat: 9AM - 7PM"
  },
  {
    location: "Delhi",
    address: "Connaught Place, New Delhi",
    phone: "+91 98765 40003",
    email: "del@verdanthomes.com",
    hours: "Mon - Sat: 9AM - 7PM"
  }
];
export const bannerImages = {
  large: "https://tse4.mm.bing.net/th/id/OIP.OTraLZIT9N98YwJ1N6rVsAHaEK?pid=Api&h=220&P=0",
  small1: "https://tse3.mm.bing.net/th/id/OIP.tICMcCXEirtqzpphZYEpAgHaE8?pid=Api&h=220&P=0",
  small2: "https://graphicsfamily.com/wp-content/uploads/edd/2023/03/Free-Modern-Real-Estate-Social-Media-Post-Design-Template.jpg",
};