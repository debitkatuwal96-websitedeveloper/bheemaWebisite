import React from 'react'
import  Hero from '../../../components/Hero'
import Footer from '../../../components/Footer'
import { FaCheckCircle, FaHeadset, FaMoneyBillWave,  FaCar, FaCarSide, FaCarAlt, FaShuttleVan, FaTruck, FaTruckPickup, FaGasPump, FaMapMarkerAlt, FaSearch, FaCalendarAlt } from 'react-icons/fa';
import { IoMdSpeedometer } from 'react-icons/io';


export default function HomeCar() {
  const features = [
    {
      icon: <FaCheckCircle className="text-green-500" size={24} />,
      title: "Free Cancellation",
      description: "No worries about changes"
    },
    {
      icon: <FaMoneyBillWave className="text-blue-500" size={24} />,
      title: "No Hidden Costs",
      description: "No surprise fees ever"
    },
    {
      icon: <FaHeadset className="text-purple-500" size={24} />,
      title: "24/7 Customer Care",
      description: "Always available to help"
    }
  ];

const categories = [
    {
      name: "Convertibles",
      icon: <FaCar className="text-red-500" size={32} />,
      subcategories: ["Coupes", "Hatchbacks", "Minivans"],
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Sedan",
      icon: <FaCarSide className="text-blue-500" size={32} />,
      subcategories: ["SUVs", "Trucks", "Wagons"],
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Luxury",
      icon: <FaCarAlt className="text-yellow-500" size={32} />,
      subcategories: ["Sports Cars", "Limousines", "Supercars"],
      image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Vans",
      icon: <FaShuttleVan className="text-green-500" size={32} />,
      subcategories: ["Passenger Vans", "Cargo Vans", "Camper Vans"],
      image: "https://images.unsplash.com/photo-1591768793355-74d04bb6608f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Trucks",
      icon: <FaTruck className="text-orange-500" size={32} />,
      subcategories: ["Pickups", "Commercial", "Off-Road"],
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Classic",
      icon: <FaTruckPickup className="text-purple-500" size={32} />,
      subcategories: ["Vintage", "Muscle Cars", "Antiques"],
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
  ];

 const cars = [
    {
      id: 1,
      featured: true,
      name: "Vinfast Fadil Standard",
      location: "California",
      transmission: "Auto",
      price: 400,
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      mileage: "15,000 mi",
      fuel: "Gasoline"
    },
    {
      id: 2,
      featured: true,
      name: "Vinfast Lux A2.0 Plus",
      location: "California",
      transmission: "Auto",
      price: 350,
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      mileage: "12,000 mi",
      fuel: "Gasoline"
    },
    {
      id: 3,
      featured: true,
      name: "Vinfast Lux V8 (SUV)",
      location: "Virginia",
      transmission: "Auto",
      price: 250,
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      mileage: "18,000 mi",
      fuel: "Gasoline"
    },
    {
      id: 4,
      featured: true,
      name: "Vinfast Fadil Plus",
      location: "San Francisco",
      transmission: "Auto",
      price: 199,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      mileage: "20,000 mi",
      fuel: "Gasoline"
    },
    {
      id: 5,
      featured: true,
      name: "Vinfast Lux SA2.0 Plus",
      location: "Portland",
      transmission: "Auto",
      price: 200,
      image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      mileage: "16,500 mi",
      fuel: "Gasoline"
    },
    {
      id: 6,
      featured: true,
      name: "Vinfast Lux S4.0 Plus",
      location: "Portland",
      transmission: "Auto",
      price: 200,
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      mileage: "14,000 mi",
      fuel: "Gasoline"
    }
  ];

 const steps = [
    {
      id: 1,
      icon: <FaSearch className="text-blue-500" size={24} />,
      title: "Find The Car",
      description: "Browse our extensive collection of vehicles and find the perfect one for your needs."
    },
    {
      id: 2,
      icon: <FaCalendarAlt className="text-green-500" size={24} />,
      title: "Book It",
      description: "Select your dates and reserve your vehicle with just a few clicks."
    },
    {
      id: 3,
      icon: <FaCarSide className="text-purple-500" size={24} />,
      title: "Grab And Go",
      description: "Pick up your car at the scheduled time and enjoy your journey."
    }
  ];



  return (
    <>
    <Hero />
{/* other secttion */}

 <div className="bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="mb-4 p-3 bg-gray-100 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>


{/* otther ssection  */}
<div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">Browse by categories</h1>
        <p className="text-lg text-gray-600">Book incredible things to do around the world.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48">
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute top-4 left-4 p-3 bg-white rounded-full shadow-md">
                {category.icon}
              </div>
              <h2 className="absolute bottom-4 left-4 text-2xl font-bold text-white">{category.name}</h2>
            </div>
            
            <div className="p-6">
              <ul className="space-y-2">
                {category.subcategories.map((subcategory, subIndex) => (
                  <li key={subIndex} className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    <span className="text-gray-700 hover:text-blue-600 transition-colors duration-200">{subcategory}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-4 w-full py-2 px-4 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors duration-300 font-medium">
                Explore {category.name}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* other section */}
 <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">Trending used cars</h1>
        <p className="text-lg text-gray-600">Book incredible things to do around the world.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map((car) => (
          <div key={car.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48">
              <img 
                src={car.image} 
                alt={car.name} 
                className="w-full h-full object-cover"
              />
              {car.featured && (
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                  Featured
                </div>
              )}
            </div>
            
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-1">{car.name}</h2>
              
              <div className="flex items-center text-gray-600 mb-3">
                <FaMapMarkerAlt className="mr-1" />
                <span>{car.location}</span>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center text-gray-600">
                  <IoMdSpeedometer className="mr-1" />
                  <span>{car.mileage}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaGasPump className="mr-1" />
                  <span>{car.fuel}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-500 text-sm">From</span>
                  <p className="text-2xl font-bold text-blue-600">${car.price}<span className="text-sm font-normal text-gray-500">/day</span></p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-300">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* other section */}

    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">How does it work?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple steps to get you on the road with your perfect rental car
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 p-4 bg-blue-50 rounded-full">
                  {step.icon}
                </div>
                <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full mb-4 text-lg font-bold">
                  {step.id}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    
    
    {/* other footer */}
    <Footer />
    </>
  )
}
