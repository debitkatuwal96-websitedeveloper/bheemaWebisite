import React, { useState } from 'react';
import { FaPlane, FaHotel, FaCalendarAlt, FaUmbrellaBeach,  FaArrowRight,  FaStar, FaMapMarkerAlt, FaClock, FaUserFriends, FaHandsHelping, FaSmileBeam, FaFutbol, FaBus, FaWalking, FaCity,  FaQuoteLeft  } from 'react-icons/fa';
import Hero from '../../../components/Hero'
import Footer from '../../../components/Footer'

export default function HomeTourAgency() {
 const [hoveredCard, setHoveredCard] = useState(null);
  const [iconPosition, setIconPosition] = useState({ x: 0, y: 0 });
  

  const deals = [
    {
      id: 1,
      featured: true,
      originalPrice: 1500,
      discountedPrice: 604,
      image: "https://images.unsplash.com/photo-1534270804882-6b5048b1c1fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      originalPrice: 850,
      discountedPrice: 322,
      image: "https://images.unsplash.com/photo-1519452635260-60359a09d8b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      originalPrice: 1300,
      discountedPrice: 974,
      image: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const handleMouseMove = (e, id) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setIconPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setHoveredCard(id);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };


  const tours = [
    {
      id: 1,
      featured: true,
      location: "New York, United States",
      title: "Fastern Discovery (Start New Orleans)",
      reviews: 1,
      duration: "H",
      price: 804,
      image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      featured: true,
      location: "New York, United States",
      title: "Paris Vacation Travel",
      reviews: 3,
      duration: "3H",
      price: 322,
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      featured: true,
      location: "Paris",
      title: "Los Angeles to San Francisco Express",
      reviews: 4,
      duration: "6H",
      price: 604,
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      featured: true,
      location: "Paris",
      title: "New York: Museum of Modern Art",
      reviews: 3,
      duration: "6H",
      price: 213,
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];
 const stats = [
    {
      icon: <FaUserFriends className="text-4xl text-blue-600" />,
      value: "1,000+",
      title: "local guides",
      description: "Morbi semper fames lobortis ac hac penatibus"
    },
    {
      icon: <FaHandsHelping className="text-4xl text-green-600" />,
      value: "Handcrafted",
      title: "experiences",
      description: "Morbi semper fames lobortis ac hac penatibus"
    },
    {
      icon: <FaSmileBeam className="text-4xl text-yellow-600" />,
      value: "96%",
      title: "happy travelers",
      description: "Morbi semper fames lobortis ac hac penatibus"
    }
  ];

 const activities = [
    {
      icon: <FaFutbol className="text-3xl text-blue-500" />,
      name: "Ligue",
      description: "Sports and league activities"
    },
    {
      icon: <FaBus className="text-3xl text-green-500" />,
      name: "Escorted tour",
      description: "Guided tour experiences"
    },
    {
      icon: <FaWalking className="text-3xl text-purple-500" />,
      name: "Footourism",
      description: "Walking tour adventures"
    },
    {
      icon: <FaCity className="text-3xl text-orange-500" />,
      name: "City trips",
      description: "Urban exploration tours"
    }
  ];

  const articles = [
    {
      id: 1,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "The day on Paris",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to...",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "Pure Luxe in Punta Mita",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to...",
      image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "All Aboard the Rocky Mountaineer",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to...",
      image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];





  return (
    <>
    
    <Hero />

    {/* Section */}
<section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Go to Venice</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            It is a long established fact that a reader will be distracted by the readable content of a page...
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {deals.map((deal) => (
            <div 
              key={deal.id}
              className="relative overflow-hidden rounded-xl shadow-lg h-96"
              onMouseMove={(e) => handleMouseMove(e, deal.id)}
              onMouseLeave={handleMouseLeave}
            >
              {/* Background Image with Zoom Effect */}
              <img
                src={deal.image}
                alt="Venice deal"
                className={`w-full h-full object-cover transition-transform duration-500 ${hoveredCard === deal.id ? 'scale-110' : 'scale-100'}`}
              />

              {/* Featured Badge */}
              {deal.featured && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                  Featured
                </div>
              )}

              {/* Price Information */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-gray-300 line-through">${deal.originalPrice}</span>
                    <p className="text-2xl font-bold">from ${deal.discountedPrice}</p>
                  </div>
                </div>
              </div>

              {/* Moving Icon */}
              {hoveredCard === deal.id && (
                <div 
                  className="absolute text-white text-3xl pointer-events-none transition-all duration-100"
                  style={{
                    left: `${iconPosition.x}px`,
                    top: `${iconPosition.y}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {deal.id === 1 ? <FaPlane /> : deal.id === 2 ? <FaHotel /> : <FaUmbrellaBeach />}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>

{/* other section */}
 <section className="relative py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-1/4 -left-20 w-40 h-40 rounded-full bg-yellow-400"></div>
        <div className="absolute bottom-1/3 -right-10 w-60 h-60 rounded-full bg-pink-500"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Sale Tag */}
          <span className="inline-block bg-yellow-400 text-blue-900 px-6 py-2 rounded-full text-lg font-bold mb-6 animate-bounce">
            Sale up for new year
          </span>
          
          {/* Main Heading */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Curabitur blandit tempus
          </h2>
          
          {/* Read More Button with icon */}
          <button className="group flex items-center justify-center mx-auto bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl">
            Read More
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>


{/* other section */}
<section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Popular tour in the month</h1>
          <h2 className="text-2xl text-blue-600 font-medium">Local Experiences You'll Love</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              {/* Tour Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                {tour.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
              </div>

              {/* Tour Info */}
              <div className="p-5">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <FaMapMarkerAlt className="mr-1" />
                  <span>{tour.location}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3">{tour.title}</h3>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-sm font-medium mr-2">{tour.reviews} Review{tour.reviews !== 1 ? 's' : ''}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-500">
                    <FaClock className="mr-1" />
                    <span className="text-sm">{tour.duration}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">from ${tour.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}
      <section className="relative py-32 bg-[url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center text-white">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Enjoy your holiday</h2>
          <p className="text-xl mb-8">Curabitur blandit tempus porttitor</p>
          
          {/* Explore Button with icon */}
          <button className="group inline-flex items-center justify-center bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl">
            Explore
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>

{/* other section */}
 <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300 rounded-xl">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="mb-3">
                <span className="text-4xl font-bold text-gray-900">{stat.value}</span>
                <h3 className="text-xl font-semibold text-gray-800">{stat.title}</h3>
              </div>
              <p className="text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

{/* other section */}

<section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Top activity</h2>
          <p className="text-gray-600">One way to vertically center is to use my-auto</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
              <div className="flex justify-center mb-4">
                {activity.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{activity.name}</h3>
              <p className="text-gray-600">{activity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>




{/* other section */}
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
          {/* Quote icon */}
          <FaQuoteLeft className="text-4xl text-gray-300 mb-6" />
          
          {/* Testimonial text */}
          <blockquote className="text-lg md:text-xl text-gray-700 italic mb-8">
            We had 10 days. Iguazu Falls, Rio, and Paraty. We had Orico as a guide for the first 4 days...he was fabulous.
          </blockquote>
          
          {/* Customer info */}
          <div className="flex items-center">
            <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg mr-4">
              BE
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Babila Ebwélé</h4>
              <p className="text-gray-600">BookingCore</p>
            </div>
          </div>
        </div>
      </div>
    </section>




{/* some section */}
<section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Recent Articles</h1>
          <p className="text-lg text-gray-600">One way to vertically center is to use my-auto</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="group overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              {/* Article Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Article Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span className="font-medium text-blue-600">{article.category}</span>
                  <span className="mx-2">•</span>
                  <FaCalendarAlt className="mr-1" />
                  <span>{article.date}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                
                <a href="#" className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-800 transition-colors">
                  Read More
                  <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

{/* Footer */}
<Footer />




    
    </>
  )
}
