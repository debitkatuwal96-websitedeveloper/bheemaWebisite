import React from 'react'
import { FaBuilding, FaShieldAlt, FaTag, FaStar, FaMapMarkerAlt, FaHotel, FaMoneyBillWave, FaNetworkWired, FaLanguage } from 'react-icons/fa';
import Hero from '../../../components/Hero'
import Footer from '../../../components/Footer'


export default function HomeHotel() {
  const features = [
    {
      icon: <FaBuilding className="text-4xl text-blue-600" />,
      number: "8",
      title: "20,000+ properties",
      description: "Morbi semper fames lobortis ac hac penatibus"
    },
    {
      icon: <FaShieldAlt className="text-4xl text-green-600" />,
      number: "8",
      title: "Trust & Safety",
      description: "Morbi semper fames lobortis ac hac penatibus"
    },
    {
      icon: <FaTag className="text-4xl text-yellow-600" />,
      number: "8",
      title: "Best Price Guarantee",
      description: "Morbi semper fames lobortis ac hac penatibus"
    }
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
      featured: false,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Portian Holiday Villas",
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
    return "Good";
  };


  const destinations = [
    { name: "VIRGINIA", hotels: null },
    { name: "LOS ANGELES", hotels: 2 },
    { name: "SAN FRANCISCO", hotels: null },
    { name: "UNITED STATES", hotels: null },
    { name: "NEW JERSEY", hotels: null },
    { name: "CALIFORNIA", hotels: 1 }
  ];

    const benefits = [
    {
      icon: <FaMoneyBillWave className="text-3xl text-blue-600" />,
      title: "Earn an additional income",
      description: "Ut elit tellus, luctus nec ullamcorper mattis"
    },
    {
      icon: <FaNetworkWired className="text-3xl text-green-600" />,
      title: "Open your network",
      description: "Ut elit tellus, luctus nec ullamcorper mattis"
    },
    {
      icon: <FaLanguage className="text-3xl text-purple-600" />,
      title: "Practice your language",
      description: "Ut elit tellus, luctus nec ullamcorper mattis"
    }
  ];

  const HotelRoom = [
    {
      id: 1,
      name: "Hotel Standard",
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

  const GetRating = (rating) => {
    return rating >= 4.5 ? "Excellent" : "Very Good";
  };


  return (
    <>
    <Hero />


    {/* Other section */}
     <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start mb-4">
                <div className="mr-4">
                  {feature.icon}
                </div>
                <span className="text-4xl font-bold text-gray-800">{feature.number}</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* other sectiooooon */}

    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Last Minute Deals</h1>
          <p className="text-lg text-gray-600">Hotel highly rated for thoughtful design</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel) => (
            <div key={hotel.id} className={`relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ${hotel.featured ? 'border-2 border-yellow-400' : 'border border-gray-200'}`}>
              {/* Hotel Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                {hotel.featured && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
              </div>

              {/* Hotel Info */}
              <div className="p-5 bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{hotel.name}</h3>
                <p className="text-gray-600 mb-3 flex items-center">
                  <FaMapMarkerAlt className="text-gray-400 mr-1" size={14} />
                  {hotel.location}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="font-semibold mr-2">{hotel.rating.toFixed(1)}/5</span>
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
            </div>
          ))}
        </div>
      </div>
    </section>


{/* Other Section */}
 <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Top Destinations</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            It is a long established fact that a reader
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {destinations.map((destination, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">{destination.name}</h2>
              {destination.hotels !== null && (
                <div className="flex items-center justify-center text-gray-600">
                  <FaHotel className="mr-1" />
                  <span>{destination.hotels} Hotel{destination.hotels !== 1 ? 's' : ''}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>


{/* otherr section */}
 <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Why be a Local Expert</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Varius massa maecenas et id dictumst mattis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-all duration-300">
              <div className="flex justify-center mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 text-center">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors duration-300">
            Become a Local Expert
          </button>
        </div>
      </div>
    </section>

{/* other section */}

<section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Bestseller Listing</h1>
          <p className="text-lg text-gray-600">Hotel highly rated for thoughtful design</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HotelRoom.map((HotelRoom) => (
            <div key={HotelRoom.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              {/* Hotel Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={HotelRoom.image}
                  alt={HotelRoom.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Hotel Info */}
              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-900 mb-1">{HotelRoom.name}</h2>
                <p className="text-gray-600 mb-3 flex items-center">
                  <FaMapMarkerAlt className="mr-1 text-gray-400" />
                  {HotelRoom.location}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="font-semibold mr-2">{HotelRoom.rating.toFixed(1)}/5</span>
                    <span className="text-sm text-gray-500">
                      {getRatingText(HotelRoom.rating)} {HotelRoom.reviews} Review{HotelRoom.reviews !== 1 ? 's' : ''}
                    </span>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">
                      from ${HotelRoom.price}<span className="text-sm font-normal text-gray-500"> /night</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

{/* componrnts */}
<Footer />



    </>
  )
}
