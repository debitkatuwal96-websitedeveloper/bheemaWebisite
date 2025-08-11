import React from 'react'
import Hero from '../../../components/Hero'
import { FaMedal, FaHandHoldingUsd, FaCalendarAlt, FaArrowRight, FaStar, FaMapMarkerAlt, FaRulerCombined, FaHeadset, FaSnowflake, FaCoffee, FaUtensils, FaParking, FaSwimmingPool, FaWifi, FaHotel, FaUmbrellaBeach } from 'react-icons/fa';
import Footer from '../../../components/Footer'


export default function Home2() {

  const services = [
    { icon: <FaSnowflake className="text-2xl" />, name: "Air Conditioning" },
    { icon: <FaCoffee className="text-2xl" />, name: "Breakfast" },
    { icon: <FaUtensils className="text-2xl" />, name: "Kitchen" },
    { icon: <FaParking className="text-2xl" />, name: "Parking" },
    { icon: <FaSwimmingPool className="text-2xl" />, name: "Pool" },
    { icon: <FaWifi className="text-2xl" />, name: "Wi-Fi Internet" }
  ];


  const hotels = [
    {
      id: 1,
      name: "The May Fair Hotel",
      location: "Paris",
      rating: 4.0,
      reviews: 2,
      price: 550,
      featured: false,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Dylan Hotel",
      location: "New York, United States",
      rating: 4.4,
      reviews: 5,
      price: 550,
      featured: true,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Parian Holiday Villas",
      location: "Paris",
      rating: 4.5,
      reviews: 2,
      price: 550,
      featured: true,
      image: "https://images.unsplash.com/photo-1582719471380-cb47b44773cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Stewart Hotel",
      location: "Los Angeles",
      rating: 4.7,
      reviews: 3,
      price: 900,
      featured: false,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const getRatingText = (rating) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 4.0) return "Very Good";
    if (rating >= 3.0) return "Good";
    return "Fair";
  };

   const resorts = [
    {
      id: 1,
      name: "STAY GREENWICH VILLAGE",
      location: "Paris",
      rating: 5.0,
      reviews: 4,
      originalPrice: 366,
      discountedPrice: 150,
      discount: 50,
      featured: true,
      sqft: "12t",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "LILY DALE VILLAGE",
      location: "Paris",
      rating: 4.7,
      reviews: 3,
      price: 250,
      featured: true,
      link: "https://tripxy.bheemainfoi.com.my/pace/lily-dale-village",
      image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "LUXURY SINGLE",
      location: "Paris",
      rating: 4.6,
      reviews: 5,
      originalPrice: 469,
      discountedPrice: 350,
      featured: true,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "PARIS GREENWICH VILLA",
      location: "Paris",
      rating: 4.3,
      reviews: 3,
      price: 500,
      sqft: "13t",
      featured: true,
      image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const GetRatingText = (rating) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 4.0) return "Very Good";
    return "Good";
  };


   const destinations = [
    {
      id: 1,
      name: "PARIS",
      hotels: 6,
      spaces: 7,
      tours: 5,
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "NEW YORK UNITED STATES",
      hotels: 2,
      spaces: 1,
      tours: 4,
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "CALIFORNIA",
      hotels: 1,
      spaces: 2,
      tours: 1,
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];


   const tours = [
    {
      id: 1,
      featured: true,
      location: "Paris",
      title: "New York Museum of Modern Art",
      reviews: 3,
      price: 213,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      featured: true,
      location: "Paris",
      title: "Los Angeles to San Francisco Express",
      reviews: 4,
      price: 604,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      featured: true,
      location: "New York, United States",
      title: "Paris Vacation Travel",
      reviews: 3,
      price: 322,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      featured: true,
      location: "New York, United States",
      title: "Eastern Discovery (Start New Orleans)",
      reviews: 1,
      price: 804,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];


   const articles = [
    {
      id: 1,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "The day on Paris",
      excerpt: "From the iconic to the unexpected, the city of San Francisco never ceases to surprise...",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "Pure Luxe in Punta Mita",
      excerpt: "Discover the luxurious side of Punta Mita with these exclusive resort experiences...",
      image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      category: "ADVENTURE TRAVEL",
      date: "07/26/2025",
      title: "All Aboard the Rocky Mountaineer",
      excerpt: "Experience Canada's breathtaking landscapes on this iconic train journey...",
      image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];
   

  return (
    <>
    <Hero />

    {/* section */}
 <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Best Selection */}
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="bg-blue-100 p-4 rounded-full mb-4">
              <FaMedal className="text-blue-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">BEST SELECTION</h3>
            <p className="text-gray-600">Gaines</p>
          </div>

          {/* Best Price Guarantee */}
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <FaHandHoldingUsd className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">BEST PRICE GUARANTEE</h3>
            <p className="text-gray-600">Gaines</p>
          </div>

          {/* 24/7 Support */}
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="bg-purple-100 p-4 rounded-full mb-4">
              <FaHeadset className="text-purple-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 SUPPORT</h3>
            <p className="text-gray-600">Gaines</p>
          </div>
        </div>
      </div>
    </section>

    {/* other section */}
 <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Hotel Best</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Motbl semper fames lobortis ac hac penatibus
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Hotel Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Featured Badge */}
                {hotel.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
              </div>

              {/* Hotel Info */}
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{hotel.name}</h3>
                
                <p className="text-gray-600 mb-2 flex items-center">
                  <FaMapMarkerAlt className="text-gray-400 mr-1" size={14} />
                  {hotel.location}
                </p>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center mr-2">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-sm font-semibold">{hotel.rating.toFixed(1)}/5</span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {getRatingText(hotel.rating)} {hotel.reviews} Review{hotel.reviews !== 1 ? 's' : ''}
                  </span>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">
                    from ${hotel.price}<span className="text-sm font-normal text-gray-500"> /night</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}
<section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Discount Badge */}
          <div className="inline-block bg-yellow-400 text-blue-900 px-6 py-2 rounded-full text-lg font-bold mb-6">
            Discount 50% Off
          </div>
          
          {/* Description */}
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Curabitur blandit tempus porttitor
          </h2>
          
          {/* Read More Button */}
          <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold text-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
            Read More
          </button>
        </div>
      </div>
    </section>

    {/* other sectioooooooon */}
<section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Top Comfort Service</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lorem ipsum is simply dummy text of the printing and typesetting industry
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-blue-600 mb-3">{service.icon}</div>
              <h3 className="text-lg font-medium text-gray-800 text-center">{service.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
    

{/* otehr section */}


 <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Service Featured Phoenix Resort</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resorts.map((resort) => (
            <div key={resort.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Resort Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={resort.image}
                  alt={resort.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Discount badge */}
                {resort.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {resort.discount}% OFF
                  </div>
                )}
                
                {/* Featured tag */}
                {resort.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
                
                {/* Price */}
                <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 px-3 py-2 rounded-lg">
                  {resort.discountedPrice ? (
                    <>
                      <span className="text-gray-400 line-through text-sm">${resort.originalPrice}</span>
                      <span className="text-lg font-bold text-blue-600 ml-2">${resort.discountedPrice}<span className="text-sm font-normal">/day</span></span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-blue-600">${resort.price}<span className="text-sm font-normal">/day</span></span>
                  )}
                </div>
              </div>

              {/* Resort Info */}
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{resort.name}</h3>
                <p className="text-gray-600 mb-3 flex items-center">
                  <FaMapMarkerAlt className="text-gray-400 mr-1" size={14} />
                  {resort.location}
                </p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="font-semibold mr-2">{resort.rating.toFixed(1)}/5</span>
                    <span className="text-sm text-gray-500">
                      {GetRatingText(resort.rating)} {resort.reviews} Review{resort.reviews !== 1 ? 's' : ''}
                    </span>
                  </div>
                  
                  {resort.sqft && (
                    <div className="flex items-center text-gray-500">
                      <FaRulerCombined className="mr-1" />
                      <span>{resort.sqft} sqft</span>
                    </div>
                  )}
                </div>
                
                {resort.link && (
                  <a 
                    href={resort.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-blue-600 hover:underline text-sm font-medium"
                  >
                    View Details →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other section */}

    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Brand Name with elegant typography */}
          <div className="mb-8">
            <span className="text-5xl font-light tracking-wider text-gray-800">HøangAnh</span>
            <span className="block mt-2 text-xl font-medium text-blue-600">Travel</span>
          </div>
          
          {/* Brand Description with refined styling */}
          <div className="text-lg text-gray-600 leading-relaxed">
            <p className="mb-6">
              Fouchus tristique fells potenti ultrices omare rhoncus semper hac facilisi
            </p>
            <p>
              Rutrum tellus lorem sem velit nisi non pharetra in dul. Fouchus tristique fells
              potenti ultrices omare rhoncus semper hac facilisi Rutrum tellus lorem sem
              velit nisi non pharetra in dul.
            </p>
          </div>
        </div>
      </div>
    </section>

{/* other section */}


 <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Travel Highlights</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div key={destination.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-96">
              {/* Destination Image */}
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              
              {/* Destination Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">{destination.name}</h3>
                
                <div className="flex justify-between">
                  <div className="flex items-center">
                    <FaHotel className="mr-2" />
                    <span>{destination.hotels} Hotel{destination.hotels !== 1 ? 's' : ''}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="mr-2" />
                    <span>{destination.spaces} Space{destination.spaces !== 1 ? 's' : ''}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <FaUmbrellaBeach className="mr-2" />
                    <span>{destination.tours} Tour{destination.tours !== 1 ? 's' : ''}</span>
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Viet Nam Travel</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <div key={tour.id} className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              {/* Tour Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {tour.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
              </div>

              {/* Tour Info */}
              <div className="p-5 bg-white">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <FaMapMarkerAlt className="mr-1" />
                  <span>{tour.location}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3">{tour.title}</h3>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-sm font-medium mr-2">{tour.rating.toFixed(1)}</span>
                    <span className="text-sm text-gray-500">{tour.reviews} Review{tour.reviews !== 1 ? 's' : ''}</span>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">from ${tour.price}</p>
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Travel News</h1>
          <p className="text-lg text-gray-600">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div 
              key={article.id} 
              className="group overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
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
                
                <a 
                  href="#" 
                  className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-800 transition-colors"
                >
                  Read More
                  <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* footer */}
    <Footer />


    </>
  )
}
