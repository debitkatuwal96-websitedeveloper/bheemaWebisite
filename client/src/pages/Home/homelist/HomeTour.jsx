import React from 'react'
import Hero from '../../../components/Hero'
import Footer from '../../../components/Footer'
import { FaMoneyBillWave, FaClock, FaStar, FaMapMarkerAlt, FaArrowRight, FaTag  } from 'react-icons/fa';

export default function HomeTour() {
    const stats = [
    { value: "1,000+", label: "local guides", description: "Expert guides in your destination" },
    { value: "Handcrafted", label: "experiences", description: "Unique activities tailored for you" },
    { value: "96%", label: "happy travelers", description: "Customer satisfaction rate" }
  ];



 const tours = [
    {
      title: "River Cruise Tour on the Seine",
      reviews: 4,
      price: { original: 1236, discount: 2400 },
      duration: "5H",
      image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Cannes and Antibes Night Tour",
      reviews: null,
      price: { original: 1402, discount: 2400 },
      duration: "1H",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "San Francisco Express Never Ceases",
      reviews: 3,
      price: { original: 715, discount: 2100 },
      duration: "4H",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Highlywood Sign Small Group Tour in Luxury Van",
      reviews: 1,
      price: { original: 1120, discount: 2100 },
      duration: "2H",
      image: "https://images.unsplash.com/photo-1515898913320-f38370edab7a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const destinations = [
    { 
      name: "Virgin Islands", 
      tourCount: 1, 
      image: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b634?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isCustom: false
    },
    { 
      name: "San Francisco", 
      tourCount: 2, 
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isCustom: false
    },
    { 
      name: "Instinct Custom", 
      tourCount: 3, 
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      isCustom: true,
      customLink: "https://tripxybheemainfotech.in/tour/destination_id-8"
    }
  ];

   const experiences = [
    {
      title: "American Parks Trail and Rapid City",
      location: "Paris",
      rating: 4,
      reviews: 3,
      duration: "2H",
      price: 438,
      featured: false,
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "New York: Museum of Modern Art",
      location: "Paris",
      rating: 4,
      reviews: 3,
      duration: "6H",
      price: 213,
      featured: true,
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Los Angeles to San Francisco Express",
      location: "Paris",
      rating: 4,
      reviews: 4,
      duration: "6H",
      price: 604,
      featured: true,
      image: "https://images.unsplash.com/photo-1470004914212-05527e49370b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Paris Vacation Travel",
      location: "New York, United States",
      rating: 4,
      reviews: 3,
      duration: "3H",
      price: 322,
      featured: true,
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];


 const testimonials = [
    {
      name: "Eva Hicks",
      rating: 4,
      comment: "Faucibus tristique felis potenti ultrices ornare rhoncus semper hac facilisi rutrum tellus lorem sem velit nisi non pharetra in dui.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Donald Wolf",
      rating: 4,
      comment: "Faucibus tristique felis potenti ultrices ornare rhoncus semper hac facilisi rutrum tellus lorem sem velit nisi non pharetra in dui.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Charlie Harrington",
      rating: 4,
      comment: "Faucibus tristique felis potenti ultrices ornare rhoncus semper hac facilisi rutrum tellus lorem sem velit nisi non pharetra in dui.",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg"
    }
  ];

  
  return (
    <>
    
    <Hero />
    {/* other section */}
  <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-sm p-8 md:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-4 hover:bg-gray-50 rounded-lg transition-all duration-300"
              >
                <h3 className="text-4xl md:text-5xl font-bold text-blue-600 mb-3">
                  {stat.value}
                </h3>
                <h4 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2 uppercase tracking-wider">
                  {stat.label}
                </h4>
                <p className="text-gray-500 italic text-base md:text-lg">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-10 text-center border-t border-gray-100 pt-8">
            <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto">
              Morbi semper fames lobortis ac hac penatibus
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* other section */}
  <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Trending Tours
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Discover our most popular experiences worldwide
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {tours.map((tour, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Tour Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  Popular
                </span>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {tour.title}
                </h3>

                {tour.reviews && (
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`${i < Math.floor(tour.reviews) ? "fill-current" : "text-gray-300"} w-4 h-4`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {tour.reviews} Review{tour.reviews > 1 ? 's' : ''}
                    </span>
                  </div>
                )}

                <div className="mt-auto flex justify-between items-center">
                  <div className="flex items-center">
                    <FaMoneyBillWave className="text-blue-600 mr-1" />
                    <span className="text-lg font-bold">
                      ${tour.price.original.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 line-through ml-2">
                      ${tour.price.discount.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <FaClock className="mr-1" />
                    <span className="text-sm">{tour.duration}</span>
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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">
          Top Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div 
              key={index} 
              className="relative h-96 rounded-xl overflow-hidden group"
            >
              {/* Destination Image */}
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6 text-white z-10">
                <div className="flex items-center mb-2">
                  <FaMapMarkerAlt className="mr-2" />
                  <h3 className="text-xl font-semibold">
                    {destination.name}
                  </h3>
                </div>

                <p className="mb-4">
                  {destination.tourCount} Tour{destination.tourCount > 1 ? 's' : ''} Available
                </p>

                <a
                  href={destination.isCustom ? destination.customLink : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center px-4 py-2 rounded-lg ${destination.isCustom ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'} text-white font-medium transition-colors duration-300 self-start`}
                >
                  {destination.isCustom ? 'Custom Tour' : 'Explore Tours'}
                  <FaArrowRight className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


{/* other section */}
  <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Local Experiences You'll Love
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {experiences.map((experience, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Experience Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6">
                {/* Featured Badge */}
                {experience.featured && (
                  <div className="inline-flex items-center bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    <FaStar className="mr-1" />
                    Featured
                  </div>
                )}

                {/* Location */}
                <p className="text-gray-500 font-medium mb-1">
                  {experience.location}
                </p>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {experience.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`${i < experience.rating ? "text-yellow-400" : "text-gray-300"} w-4 h-4`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {experience.reviews} Review{experience.reviews !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Duration and Price */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-gray-600">
                    <FaClock className="mr-1" />
                    <span className="text-sm">{experience.duration}</span>
                  </div>
                  <div className="flex items-center text-blue-600 font-bold">
                    <FaTag className="mr-1" />
                    <span>${experience.price.toLocaleString()}</span>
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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 bg-blue-300 p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Know your city?
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join 2000+ locals & 1200+ contributors from 3000 cities
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-center mb-8">Our happy clients</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                  <div className="flex text-yellow-400 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < testimonial.rating ? "text-yellow-400" : "text-gray-300"} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                {testimonial.comment}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>







    {/* other footer */}
    <Footer />
    
    </>
  )
}
