import React, { useState, useEffect } from 'react';
import { FiSearch, FiCalendar, FiUser, FiMapPin } from 'react-icons/fi';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('hotel');
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('2025-07-26');
  const [checkOut, setCheckOut] = useState('2025-07-27');
  const [guests, setGuests] = useState({ adults: 1, children: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sample background images for slideshow
  const slides = [
    'https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    'https://images.unsplash.com/photo-1488085061387-422e29b40080?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  ];

  // Auto-rotate slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search logic here
    console.log({ activeTab, location, checkIn, checkOut, guests });
  };

  return (
    <div className="relative h-screen max-h-[800px] overflow-hidden">
      {/* Background slideshow */}
      <div className="absolute inset-0 z-0 transition-opacity duration-1000">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url(${slide})` }}
          />
        ))}
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-white">
        <h1 className="mb-2 text-4xl font-bold md:text-5xl lg:text-6xl">Where would you like to go?</h1>
        <p className="mb-8 text-xl">Discover your perfect getaway</p>

        {/* Booking tabs */}
        <div className="w-full max-w-4xl rounded-t-lg bg-white bg-opacity-90 p-1 shadow-lg">
          <div className="flex">
            {['hotel', 'space', 'tour', 'car', 'event', 'flight'].map((tab) => (
              <button
                key={tab}
                className={`flex-1 py-3 px-2 text-sm font-medium uppercase transition-colors ${activeTab === tab ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-100'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Booking form */}
        <form onSubmit={handleSearch} className="w-full max-w-4xl rounded-b-lg bg-white bg-opacity-90 p-6 shadow-lg">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <FiMapPin className="text-gray-500" />
              </div>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-gray-700 focus:border-blue-500 focus:outline-none"
                placeholder="Where are you going?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <FiCalendar className="text-gray-500" />
              </div>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-gray-700 focus:border-blue-500 focus:outline-none"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <FiCalendar className="text-gray-500" />
              </div>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-gray-700 focus:border-blue-500 focus:outline-none"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <FiUser className="text-gray-500" />
              </div>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-gray-700 focus:border-blue-500 focus:outline-none"
                value={`${guests.adults} Adult${guests.adults !== 1 ? 's' : ''} – ${guests.children} Child${guests.children !== 1 ? 'ren' : ''}`}
                readOnly
                onClick={() => {
                  // In a real app, this would open a guest selector modal
                  const newAdults = prompt('Adults:', guests.adults);
                  const newChildren = prompt('Children:', guests.children);
                  if (newAdults !== null && newChildren !== null) {
                    setGuests({
                      adults: parseInt(newAdults) || 0,
                      children: parseInt(newChildren) || 0
                    });
                  }
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-blue-600 py-4 px-6 text-lg font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <FiSearch className="mr-2" />
            SEARCH
          </button>
        </form>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full transition-colors ${index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;