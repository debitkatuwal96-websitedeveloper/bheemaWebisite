
import React, { useState, useEffect } from 'react';
import { useScrollPosition } from '@n8tb1t/use-scroll-position';
import Hero from '../../components/Hero'
import { Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaUserFriends, FaCar, FaCogs, FaSuitcase, FaDoorOpen } from 'react-icons/fa';

import Footer from '../../components/Footer'

export default function Home() {
 const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Track scroll position for parallax effect
  useScrollPosition(({ currPos }) => {
    setScrollPosition(-currPos.y);
  });

  // Animation trigger on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Sample hotel offers data
  const offers = [
    {
      id: 1,
      title: "Luxury Beach Resort",
      discount: "40% OFF",
      price: "$199",
      originalPrice: "$330",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      id: 2,
      title: "Mountain Retreat",
      discount: "35% OFF",
      price: "$149",
      originalPrice: "$230",
      image: "https://images.unsplash.com/photo-1582719471380-cb47b44773cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      id: 3,
      title: "City Center Hotel",
      discount: "25% OFF",
      price: "$129",
      originalPrice: "$172",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    }
  ];

   const hotels = [
    {
      id: 1,
      name: "Hotel Stanford",
      location: "Paris",
      rating: 5.0,
      reviews: 4,
      price: 300,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Hotel WBF Hammachi",
      location: "Paris",
      rating: 4.7,
      reviews: 3,
      price: 350,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Castello Casole Hotel",
      location: "Paris",
      rating: 5.0,
      reviews: 3,
      price: 350,
      image: "https://images.unsplash.com/photo-1582719471380-cb47b44773cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Redac Gateway Hotel",
      location: "Paris",
      rating: 4.5,
      reviews: 4,
      price: 500,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

   const destinations = [
    {
      id: 1,
      name: "PARIS",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      spaces: 7,
      hotels: 6,
      tours: 5,
      link: "/paris"
    },
    {
      id: 2,
      name: "UNITED STATES",
      image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      spaces: 0,
      hotels: 0,
      tours: 0,
      link: "https://tripxybheemainfotech.in/notethocation_id=2"
    },
    {
      id: 3,
      name: "NEW YORK UNITED STATES",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      spaces: 1,
      hotels: 2,
      tours: 4,
      link: "/new-york"
    },
    {
      id: 4,
      name: "CALIFORNIA",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      spaces: 23,
      hotels: 11,
      tours: 11,
      link: "/california"
    },
    {
      id: 5,
      name: "LOS ANGELES",
      image: "https://images.unsplash.com/photo-1515895309288-a3815ab7cf81?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      spaces: 0,
      hotels: 0,
      tours: 0,
      link: "/los-angeles"
    },
    {
      id: 6,
      name: "NEW JERSEY",
      image: "https://images.unsplash.com/photo-1501325087108-ae3ee3fad52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      spaces: 0,
      hotels: 0,
      tours: 0,
      link: "/new-jersey"
    }
  ];

   const tours = [
    {
      id: 1,
      title: "American Parks Trail",
      subtitle: "end Rapid City",
      date: "2/1 - Paris",
      originalPrice: 2000,
      discountedPrice: 438,
      tag: "Featured",
      image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "New York: Museum of Modern Art",
      subtitle: "",
      date: "6/1 - Paris",
      originalPrice: 900,
      discountedPrice: 213,
      tag: "Featured",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Los Angeles to San Francisco Express",
      subtitle: "",
      date: "6/1 - Paris",
      originalPrice: 1500,
      discountedPrice: 604,
      tag: "Featured",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];


  const rentals = [
    {
      id: 1,
      title: "STAY GREENWICH VILLAGE",
      location: "Paris",
      price: 500,
      discount: 50,
      rating: 5.0,
      reviews: 4,
      featured: true,
      beds: 9,
      baths: 8,
      guests: 1,
      sqft: 121,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "LILY DALE VILLAGE",
      location: "Paris",
      price: 250,
      rating: 4.7,
      reviews: 3,
      beds: 5,
      baths: 7,
      guests: 9,
      sqft: 132,
      image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "LUXURY SINGLE",
      location: "Paris",
      price: 350,
      rating: 4.6,
      reviews: 5,
      featured: true,
      beds: 10,
      baths: 1,
      guests: 134,
      sqft: 134,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "PARIS GREENWICH VILLA",
      location: "Paris",
      price: 500,
      rating: 4.3,
      reviews: 3,
      featured: true,
      beds: 9,
      baths: 6,
      guests: 10,
      sqft: 138,
      image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const cars = [
    {
      id: 1,
      name: "Vinfast Facili Standard Passenger",
      location: "",
      price: 400,
      featured: true,
      transmission: 7,
      passengers: 6,
      luggage: 4,
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Vinfast Lux A2.0 Plus",
      location: "California",
      price: 350,
      featured: true,
      transmission: 10,
      passengers: 6,
      luggage: 4,
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Vinfast Lux V8 (SUV)",
      location: "Virginia",
      price: 250,
      transmission: 4,
      passengers: 6,
      luggage: 4,
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Toyota Pflus Plus",
      location: "San Francisco",
      price: 199,
      featured: true,
      transmission: 10,
      passengers: 8,
      luggage: 4,
      image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      name: "Vinfast Lux SA2.0 Plus",
      location: "Mercedes Benz",
      price: 0,
      image: "https://images.unsplash.com/photo-1493238792000-8113da705763?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      name: "Vinfast Facili Plus",
      location: "",
      price: 0,
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];


  const events = [
    {
      id: 1,
      title: "Event of Washington, D.C.",
      description: "Highlights",
      location: "San Francisco",
      rating: 4.8,
      reviews: 4,
      startTime: "17:00",
      duration: "8H",
      originalPrice: 2160,
      discountedPrice: 1599,
      discount: 23,
      featured: true,
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "New York – Discover America",
      description: "",
      location: "New Jersey",
      rating: 4.7,
      reviews: 3,
      startTime: "14:00",
      duration: "8H",
      price: 300,
      featured: true,
      image: "https://images.unsplash.com/photo-1501612780327-45045538702b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Origami Crane Wedding Planners",
      description: "",
      location: "Los Angeles",
      rating: 5.0,
      reviews: 1,
      startTime: "18:00",
      duration: "",
      price: "",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a5d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Northern Lights Event Planners",
      description: "",
      location: "United States",
      rating: 4.0,
      reviews: 2,
      startTime: "20:00",
      duration: "4H",
      originalPrice: 660,
      discountedPrice: 600,
      image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

   const blogs = [
    {
      id: 1,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "The day on Paris",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to...",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      blogPage: "/blog/the-day-on-paris",
      externalLink: ""
    },
    {
      id: 2,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "Pure Luxe in Punta Mita",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to...",
      image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      blogPage: "/blog/pure-luxe-punta-mita",
      externalLink: "https://tripzy.bheemainfotech.in/news/pure-luxe-in-punta-mita"
    },
    {
      id: 3,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "All Aboard the Rocky Mountaineer",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to...",
      image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      blogPage: "/blog/rocky-mountaineer",
      externalLink: ""
    }
  ];

   const testimonials = [
    {
      id: 1,
      name: "Eva Hicks",
      rating: 4,
      comment: "Faucibus tristique felis potenti ultrices omore rhoncus semper hac facilisi. Rutrum tellus lorem sem velit nisi non pharetra in dul.",
      avatar: "https://randomuser.me/api/portraits/women/43.jpg"
    },
    {
      id: 2,
      name: "Donald Wolf",
      rating: 4,
      comment: "Faucibus tristique felis potenti ultrices omore rhoncus semper hac facilisi. Rutrum tellus lorem sem velit nisi non pharetra in dul.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      name: "Charlie Harrington",
      rating: 4,
      comment: "Faucibus tristique felis potenti ultrices omore rhoncus semper hac facilisi. Rutrum tellus lorem sem velit nisi non pharetra in dul.",
      avatar: "https://randomuser.me/api/portraits/men/65.jpg"
    }
  ];

  // Function to render star ratings
  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300 fill-current'}`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };




  return (
    <>
    <Hero />

{/* NExt section  */}
 <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 to-purple-900 py-20 text-white">
      {/* Animated background elements */}
      <div 
        className="absolute top-0 left-0 h-full w-full opacity-10"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")',
          backgroundSize: 'cover',
          transform: `translateY(${scrollPosition * 0.2}px)`
        }}
      />

      <div className="container mx-auto px-4">
        {/* Header with parallax effect */}
        <div 
          className={`mb-16 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ transform: `translateY(${scrollPosition * 0.1}px)` }}
        >
          <span className="mb-4 inline-block rounded-full bg-yellow-400 px-6 py-2 text-sm font-bold uppercase tracking-wider text-blue-900">
            Holiday Sale
          </span>
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">
            Special Offers
          </h2>
          <p 
            className="mx-auto mt-4 max-w-2xl text-lg opacity-90"
            style={{ transform: `translateX(${scrollPosition * 0.05}px)` }}
          >
            Find Your Perfect Hotels Get the best prices on 20,000+ properties
          </p>
        </div>

        {/* Offers grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, index) => (
            <div 
              key={offer.id}
              className={`group relative overflow-hidden rounded-xl shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: `${index * 100}ms`,
                transform: `translateY(${scrollPosition * 0.05}px)`
              }}
            >
              <div 
                className="h-64 bg-cover bg-center transition-all duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${offer.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="mb-2 inline-block rounded-full bg-red-500 px-3 py-1 text-xs font-bold">
                  {offer.discount}
                </span>
                <h3 className="text-xl font-bold">{offer.title}</h3>
                <div className="mt-1 flex items-center">
                  <span className="text-2xl font-bold">{offer.price}</span>
                  <span className="ml-2 text-sm line-through opacity-70">{offer.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter and Tips section */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Newsletter card */}
          <div 
            className={`rounded-xl bg-white bg-opacity-10 p-8 backdrop-blur-sm transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0 -translate-x-10'}`}
            style={{ transform: `translateX(${scrollPosition * -0.03}px)` }}
          >
            <h3 className="mb-4 text-2xl font-bold">Newsletters</h3>
            <p className="mb-6 opacity-90">
              Join for free and get our tailored newsletters full of hot travel deals.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 rounded-l-lg border-0 bg-white bg-opacity-20 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="rounded-r-lg bg-yellow-400 px-6 py-3 font-bold text-blue-900 transition-colors hover:bg-yellow-300">
                Subscribe
              </button>
            </div>
          </div>

          {/* Travel Tips card */}
          <div 
            className={`rounded-xl bg-white bg-opacity-10 p-8 backdrop-blur-sm transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0 translate-x-10'}`}
            style={{ transform: `translateX(${scrollPosition * 0.03}px)` }}
          >
            <h3 className="mb-4 text-2xl font-bold">Travel Tips</h3>
            <p className="mb-6 opacity-90">
              Tips from our travel experts to make your next trip even better.
            </p>
            <div className="space-y-4">
              {[
                "Book flights on Tuesday for best prices",
                "Always check cancellation policies",
                "Travel insurance is worth it",
                "Pack light to avoid baggage fees"
              ].map((tip, i) => (
                <div key={i} className="flex items-start">
                  <span className="mr-3 mt-1 inline-block h-2 w-2 rounded-full bg-yellow-400" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* other secotion  */}
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Bestseller Listing</h2>
          <p className="text-lg text-gray-600">Hotel highly rated for thoughtful design</p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative overflow-hidden h-64">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-110"
                  style={{ backgroundImage: `url(${hotel.image})` }}
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow-md flex items-center">
                  <svg className="w-4 h-4 text-yellow-400 fill-current mr-1" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold text-gray-800">{hotel.rating.toFixed(1)}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{hotel.name}</h3>
                <p className="text-gray-600 mb-3 flex items-center">
                  <svg className="w-4 h-4 fill-current text-gray-400 mr-1" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {hotel.location}
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-yellow-500 font-semibold">Excellent</span>
                    <span className="text-gray-500 mx-1">-</span>
                    <span className="text-gray-500">{hotel.reviews} Reviews</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">from</p>
                    <p className="text-lg font-bold text-blue-600">${hotel.price}<span className="text-sm font-normal text-gray-500"> /night</span></p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}

     <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Top Destinations</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            It is a long established fact that a reader
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <div key={destination.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Image with hover glow effect */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white z-10">
                  {destination.name}
                </h3>
              </div>

              {/* Stats links */}
              <div className="p-4 bg-gray-50">
                {(destination.spaces > 0 || destination.hotels > 0 || destination.tours > 0) ? (
                  <div className="flex justify-between text-sm">
                    {destination.spaces > 0 && (
                      <Link to={destination.link} className="text-blue-600 hover:text-blue-800 hover:underline">
                        {destination.spaces} spaces
                      </Link>
                    )}
                    {destination.hotels > 0 && (
                      <Link to={destination.link} className="text-blue-600 hover:text-blue-800 hover:underline">
                        {destination.hotels} hotels
                      </Link>
                    )}
                    {destination.tours > 0 && (
                      <Link to={destination.link} className="text-blue-600 hover:text-blue-800 hover:underline">
                        {destination.tours} tours
                      </Link>
                    )}
                  </div>
                ) : (
                  <Link 
                    to={destination.link} 
                    className="block text-center text-blue-600 hover:text-blue-800 hover:underline py-2"
                  >
                    Explore {destination.name}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* more section */}

        <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Our best promotion tours</h2>
          <p className="text-lg text-gray-600">Most popular destinations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <div key={tour.id} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              {/* Image with overlay */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Tag */}
                {tour.tag && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    {tour.tag}
                  </div>
                )}
              </div>

              {/* Tour info */}
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{tour.title}</h3>
                {tour.subtitle && <p className="text-gray-600 mb-2">{tour.subtitle}</p>}
                <p className="text-gray-500 mb-4">{tour.date}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-gray-400 line-through mr-2">${tour.originalPrice}</span>
                    <span className="text-2xl font-bold text-blue-600">${tour.discountedPrice}</span>
                  </div>
                </div>

                {/* Hidden "Book Now" button that appears on hover */}
                <div className="absolute bottom-0 left-0 right-0 bg-blue-600 text-white text-center py-3 font-bold transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0">
                  BOOK NOW
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


{/* other section */}

<section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Rental Listing</h2>
          <p className="text-lg text-gray-600">Homes highly rated for thoughtful design</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rentals.map((rental) => (
            <div key={rental.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Image with zoom effect */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={rental.image}
                  alt={rental.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Discount badge */}
                {rental.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {rental.discount}% OFF
                  </div>
                )}
                
                {/* Featured tag */}
                {rental.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
                
                {/* Price */}
                <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 px-3 py-2 rounded-lg">
                  <span className="text-lg font-bold text-gray-900">${rental.price}<span className="text-sm font-normal">/day</span></span>
                </div>
              </div>

              {/* Property info */}
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{rental.title}</h3>
                <p className="text-gray-600 mb-2 flex items-center">
                  <svg className="w-4 h-4 fill-current text-gray-400 mr-1" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {rental.location}
                </p>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    <svg className="w-4 h-4 text-yellow-400 fill-current mr-1" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-semibold">{rental.rating.toFixed(1)}/5</span>
                  </div>
                  <span className="text-sm text-gray-500">Excellent</span>
                  <span className="mx-1 text-gray-300">•</span>
                  <span className="text-sm text-gray-500">{rental.reviews} Reviews</span>
                </div>

                {/* Amenities with hover effects */}
                <div className="flex justify-between border-t border-gray-100 pt-3">
                  <div className="relative group/amenity">
                    <div className="flex items-center text-gray-500 group-hover/amenity:text-blue-500 transition-colors">
                      <FaBed className="mr-1" />
                      <span>{rental.beds}</span>
                    </div>
                    <div className="absolute -top-8 left-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/amenity:opacity-100 transition-opacity whitespace-nowrap">
                      {rental.beds} {rental.beds === 1 ? 'Bed' : 'Beds'}
                    </div>
                  </div>
                  
                  <div className="relative group/amenity">
                    <div className="flex items-center text-gray-500 group-hover/amenity:text-blue-500 transition-colors">
                      <FaBath className="mr-1" />
                      <span>{rental.baths}</span>
                    </div>
                    <div className="absolute -top-8 left-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/amenity:opacity-100 transition-opacity whitespace-nowrap">
                      {rental.baths} {rental.baths === 1 ? 'Bath' : 'Baths'}
                    </div>
                  </div>
                  
                  <div className="relative group/amenity">
                    <div className="flex items-center text-gray-500 group-hover/amenity:text-blue-500 transition-colors">
                      <FaUserFriends className="mr-1" />
                      <span>{rental.guests}</span>
                    </div>
                    <div className="absolute -top-8 left-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/amenity:opacity-100 transition-opacity whitespace-nowrap">
                      {rental.guests} {rental.guests === 1 ? 'Guest' : 'Guests'}
                    </div>
                  </div>
                  
                  <div className="relative group/amenity">
                    <div className="flex items-center text-gray-500 group-hover/amenity:text-blue-500 transition-colors">
                      <FaRulerCombined className="mr-1" />
                      <span>{rental.sqft}</span>
                    </div>
                    <div className="absolute -top-8 left-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/amenity:opacity-100 transition-opacity whitespace-nowrap">
                      {rental.sqft} sqft
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section  */}
     <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Car Trending</h2>
          <p className="text-lg text-gray-600">Book incredible things to do around the world.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Image with zoom effect */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Featured badge */}
                {car.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
                
                {/* Price */}
                {car.price > 0 && (
                  <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 px-3 py-2 rounded-lg">
                    <span className="text-lg font-bold text-gray-900">from ${car.price}<span className="text-sm font-normal">/day</span></span>
                  </div>
                )}
              </div>

              {/* Car info */}
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{car.name}</h3>
                {car.location && (
                  <p className="text-gray-600 mb-3 flex items-center">
                    <svg className="w-4 h-4 fill-current text-gray-400 mr-1" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {car.location}
                  </p>
                )}

                {/* Specs with hover tooltips */}
                {car.transmission && (
                  <div className="flex justify-between border-t border-gray-100 pt-3">
                    <div className="relative group/spec">
                      <div className="flex flex-col items-center text-gray-500 group-hover/spec:text-blue-500 transition-colors">
                        <FaCogs className="text-lg mb-1" />
                        <span className="text-xs">{car.transmission}</span>
                      </div>
                      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/spec:opacity-100 transition-opacity whitespace-nowrap">
                        {car.transmission} Auto
                      </div>
                    </div>
                    
                    <div className="relative group/spec">
                      <div className="flex flex-col items-center text-gray-500 group-hover/spec:text-blue-500 transition-colors">
                        <FaUserFriends className="text-lg mb-1" />
                        <span className="text-xs">{car.passengers}</span>
                      </div>
                      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/spec:opacity-100 transition-opacity whitespace-nowrap">
                        {car.passengers} Passengers
                      </div>
                    </div>
                    
                    <div className="relative group/spec">
                      <div className="flex flex-col items-center text-gray-500 group-hover/spec:text-blue-500 transition-colors">
                        <FaSuitcase className="text-lg mb-1" />
                        <span className="text-xs">{car.luggage}</span>
                      </div>
                      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/spec:opacity-100 transition-opacity whitespace-nowrap">
                        {car.luggage} Luggage
                      </div>
                    </div>
                    
                    <div className="relative group/spec">
                      <div className="flex flex-col items-center text-gray-500 group-hover/spec:text-blue-500 transition-colors">
                        <FaDoorOpen className="text-lg mb-1" />
                        <span className="text-xs">4</span>
                      </div>
                      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/spec:opacity-100 transition-opacity whitespace-nowrap">
                        4 Doors
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}

     <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Classical Music Event</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event) => (
            <div key={event.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Image with zoom effect */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Discount badge */}
                {event.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {event.discount}% OFF
                  </div>
                )}
                
                {/* Featured tag */}
                {event.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
              </div>

              {/* Event info */}
              <div className="p-4 bg-white">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                    {event.description && (
                      <p className="text-sm text-blue-600">{event.description}</p>
                    )}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-3 flex items-center">
                  <svg className="w-4 h-4 fill-current text-gray-400 mr-1" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {event.location}
                </p>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center mr-4">
                    <svg className="w-4 h-4 text-yellow-400 fill-current mr-1" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-semibold">{event.rating.toFixed(1)}/5</span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {event.rating >= 4.5 ? 'Excellent' : event.rating >= 3.5 ? 'Good' : 'Fair'} {event.reviews} Review{event.reviews !== 1 ? 's' : ''}
                  </span>
                </div>
                
                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <div className="text-sm text-gray-500">
                    Start Time: <span className="font-medium">{event.startTime}</span>
                  </div>
                  
                  <div className="text-right">
                    {event.duration && (
                      <p className="text-sm text-gray-500">{event.duration}</p>
                    )}
                    {event.discountedPrice ? (
                      <p className="text-lg font-bold text-blue-600">
                        from <span className="text-gray-400 line-through">${event.originalPrice}</span> ${event.discountedPrice}
                      </p>
                    ) : event.price ? (
                      <p className="text-lg font-bold text-blue-600">from ${event.price}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}

     <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Image with zoom effect */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Blog content */}
              <div className="p-6 bg-white">
                <div className="flex items-center text-sm text-blue-600 mb-2">
                  <span>{blog.category}</span>
                  <span className="mx-2">•</span>
                  <span>{blog.date}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{blog.title}</h3>
                <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                
                {/* Conditional rendering for links */}
                {blog.externalLink ? (
                  <>
                    <Link 
                      to={blog.blogPage} 
                      className="inline-block text-blue-600 font-medium hover:underline mr-4"
                    >
                      Read More
                    </Link>
                    <a 
                      href={blog.externalLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block text-blue-600 font-medium hover:underline"
                    >
                      Visit Site
                    </a>
                  </>
                ) : (
                  <Link 
                    to={blog.blogPage} 
                    className="inline-block text-blue-600 font-medium hover:underline"
                  >
                    Read More
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}

    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Know your city?</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join 2000+ locals & 1200+ contributors from 3000 cities
          </p>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">Our happy clients</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full object-cover mb-3"
                  />
                  <h3 className="text-lg font-semibold text-gray-900">{testimonial.name}</h3>
                  <div className="mt-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="text-gray-600 text-center">
                  {testimonial.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <Footer />

    </>
  )
}
