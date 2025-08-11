import React from 'react';
import { FaStar, FaBed, FaBath, FaRulerCombined, FaUserFriends, FaUtensils, FaWifi, FaCar, FaSwimmingPool, FaSnowflake, FaHome, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { MdFeaturedPlayList } from 'react-icons/md';
import Hero from '../../../components/Hero';
import Footer from '../../../components/Footer';

export default function HomeSpace() {
  const homes = [
    {
      id: 1,
      featured: true,
      price: 300,
      type: 'LUXURY STUDIO',
      location: 'New York, United States',
      rating: 4.8,
      reviews: 4,
      beds: 0,
      baths: 0,
      size: 195,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 2,
      featured: false,
      price: 650,
      type: 'LUXURY APARTMENT',
      location: 'California',
      rating: 4.5,
      reviews: 4,
      beds: 6,
      baths: 5,
      size: 197,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 3,
      featured: true,
      price: 650,
      type: 'BEAUTIFUL LOFT',
      location: 'California',
      rating: 4.5,
      reviews: 2,
      beds: 7,
      baths: 8,
      size: 195,
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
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

  const filters = [
    { icon: <FaHome className="text-lg" />, label: "Home Type" },
    { icon: <FaSnowflake className="text-lg" />, label: "Air Conditioning" },
    { icon: <FaUtensils className="text-lg" />, label: "Breakfast" },
    { icon: <FaUtensils className="text-lg" />, label: "Kitchen" },
    { icon: <FaCar className="text-lg" />, label: "Parking" },
    { icon: <FaSwimmingPool className="text-lg" />, label: "Pool" },
    { icon: <FaWifi className="text-lg" />, label: "Wi-Fi Internet" },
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

  return (
    <>
      <Hero />
      
      {/* Recommended Homes Section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Recommended Homes</h2>
        <p className="text-gray-600 mb-8">Homes highly rated for thoughtful design</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homes.map((home) => (
            <div key={home.id} className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={home.image} 
                  alt={home.type} 
                  className="w-full h-48 object-cover"
                />
                {home.featured && (
                  <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded flex items-center">
                    <MdFeaturedPlayList className="text-yellow-500 mr-1" />
                    <span className="text-sm font-medium">Featured</span>
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-white px-3 py-1 rounded-full shadow">
                  <span className="font-bold">${home.price}</span>
                  <span className="text-xs text-gray-500"> /day</span>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{home.type}</h3>
                <p className="text-gray-600 text-sm mb-2">{home.location}</p>
                
                <div className="flex items-center mb-3">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="font-medium">{home.rating}/5</span>
                  <span className="text-gray-500 text-sm ml-1">({home.reviews} Reviews)</span>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm space-x-4">
                  {home.beds > 0 ? (
                    <div className="flex items-center">
                      <FaBed className="mr-1" />
                      <span>{home.beds} beds</span>
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <FaUserFriends className="mr-1" />
                      <span>Studio</span>
                    </div>
                  )}
                  
                  {home.baths > 0 && (
                    <div className="flex items-center">
                      <FaBath className="mr-1" />
                      <span>{home.baths} baths</span>
                    </div>
                  )}
                  
                  <div className="flex items-center">
                    <FaRulerCombined className="mr-1" />
                    <span>{home.size} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Amenities Filter Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Find your perfect stay</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {filters.map((filter, index) => (
              <button
                key={index}
                className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group"
              >
                <div className="bg-blue-100 group-hover:bg-blue-500 p-3 rounded-full mb-2 transition-all duration-200">
                  <span className="text-blue-600 group-hover:text-white">{filter.icon}</span>
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 text-center">
                  {filter.label}
                </span>
              </button>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-gray-600 text-sm">
              It is a long established fact that a reader will be distracted by the readable content.
            </p>
          </div>
        </div>
      </div>

      {/* section  */}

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


          {/* other  */}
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
          
      

      <Footer />
    </>
  );
}



































// import React from 'react'
// import { FaStar, FaBed, FaBath, FaRulerCombined, FaUserFriends } from 'react-icons/fa';
// import { FiHome, FiWifi, FiCoffee, FiParking, FiDroplet, FiWind } from "react-icons/fi";
// import { MdFeaturedPlayList } from 'react-icons/md';
// import Hero from '../../../components/Hero'
// import Footer from '../../../components/Footer'

// export default function HomeSpace() {

// const homes = [
//     {
//       id: 1,
//       featured: true,
//       price: 300,
//       type: 'LUXURY STUDIO',
//       location: 'New York, United States',
//       rating: 4.8,
//       reviews: 4,
//       beds: 0,
//       baths: 0,
//       size: 195,
//       image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
//     },
//     {
//       id: 2,
//       featured: false,
//       price: 650,
//       type: 'LUXURY APARTMENT',
//       location: 'California',
//       rating: 4.5,
//       reviews: 4,
//       beds: 6,
//       baths: 5,
//       size: 197,
//       image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
//     },
//     {
//       id: 3,
//       featured: true,
//       price: 650,
//       type: 'BEAUTIFUL LOFT',
//       location: 'California',
//       rating: 4.5,
//       reviews: 2,
//       beds: 7,
//       baths: 8,
//       size: 195,
//       image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
//     }
//   ];

//   const filters = [
//     { icon: <FiHome className="text-lg" />, label: "Home Type" },
//     { icon: <FiWind className="text-lg" />, label: "Air Conditioning" },
//     { icon: <FiCoffee className="text-lg" />, label: "Breakfast" },
//     { icon: <FiHome className="text-lg" />, label: "Kitchen" }, // Could use a kitchen icon instead
//     { icon: <FiParking className="text-lg" />, label: "Parking" },
//     { icon: <FiDroplet className="text-lg" />, label: "Pool" },
//     { icon: <FiWifi className="text-lg" />, label: "Wi-Fi Internet" },
//   ];

//   return (
//     <>
    
//     <Hero />
// {/* Section components */}

//  <div className="max-w-6xl mx-auto px-4 py-8">
//       <h2 className="text-2xl font-bold mb-6">Recommended Homes</h2>
//       <p className="text-gray-600 mb-8">Homes highly rated for thoughtful design</p>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {homes.map((home) => (
//           <div key={home.id} className=" rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
//             {/* Image */}
//             <div className="relative">
//               <img 
//                 src={home.image} 
//                 alt={home.type} 
//                 className="w-full h-48 object-cover"
//               />
//               {home.featured && (
//                 <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded flex items-center">
//                   <MdFeaturedPlayList className="text-yellow-500 mr-1" />
//                   <span className="text-sm font-medium">Featured</span>
//                 </div>
//               )}
//               <div className="absolute bottom-2 right-2 bg-white px-3 py-1 rounded-full shadow">
//                 <span className="font-bold">${home.price}</span>
//                 <span className="text-xs text-gray-500"> /day</span>
//               </div>
//             </div>
            
//             {/* Details */}
//             <div className="p-4">
//               <h3 className="font-bold text-lg mb-1">{home.type}</h3>
//               <p className="text-gray-600 text-sm mb-2">{home.location}</p>
              
//               <div className="flex items-center mb-3">
//                 <FaStar className="text-yellow-400 mr-1" />
//                 <span className="font-medium">{home.rating}/5</span>
//                 <span className="text-gray-500 text-sm ml-1">Excellent {home.reviews} Reviews</span>
//               </div>
              
//               {/* Amenities */}
//               <div className="flex items-center text-gray-500 text-sm space-x-4">
//                 {home.beds > 0 ? (
//                   <div className="flex items-center">
//                     <FaBed className="mr-1" />
//                     <span>{home.beds}</span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center">
//                     <FaUserFriends className="mr-1" />
//                     <span>No People</span>
//                   </div>
//                 )}
                
//                 {home.baths > 0 && (
//                   <div className="flex items-center">
//                     <FaBath className="mr-1" />
//                     <span>{home.baths}</span>
//                   </div>
//                 )}
                
//                 <div className="flex items-center">
//                   <FaRulerCombined className="mr-1" />
//                   <span>{home.size} sqft</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>



//     {/* other Section */}
//    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       <div className="bg-white rounded-xl shadow-sm p-6">
//         <h2 className="text-xl font-semibold text-gray-800 mb-6">Find your perfect stay</h2>
        
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
//           {filters.map((filter, index) => (
//             <button
//               key={index}
//               className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group"
//             >
//               <div className="bg-blue-100 group-hover:bg-blue-500 p-3 rounded-full mb-2 transition-all duration-200">
//                 <span className="text-blue-600 group-hover:text-white">{filter.icon}</span>
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 text-center">
//                 {filter.label}
//               </span>
//             </button>
//           ))}
//         </div>
        
//         <div className="mt-6 pt-6 border-t border-gray-100">
//           <p className="text-gray-600 text-sm">
//             It is a long established fact that a reader will be distracted by the readable content.
//           </p>
//         </div>
//       </div>
//     </div>


//     {/* other section */}


    
    
    
    
    
//     {/* Footer */}
//     <Footer />
    
//     </>
//   )
// }
