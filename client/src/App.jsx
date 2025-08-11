// import { useState } from 'react'
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';

// Page components

// import Home from './pages/Home';
// import Hotel from './pages/Hotel';
// import Tours from './pages/Tours';
// import Space from './pages/Space';
// import Car from './pages/Car';
// import Event from './pages/Event';
// import Flight from './pages/Flight';
// import Pages from './pages/Pages';
// import Contact from './pages/Contact';
// import NotFound from './pages/NotFound';

import './App.css'
import Home from './pages/Home/Home';
import Homev from './pages/Home/homelist/Homev';
import HomeCar from './pages/Home/homelist/HomeCar';
import HomeHotel from './pages/Home/homelist/HomeHotel';
import HomeSpace from './pages/Home/homelist/HomeSpace';
import HomeTour from './pages/Home/homelist/HomeTour';
import HomeTourAgency from './pages/Home/homelist/HomeTourAgency';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
     <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Home Dropdown */}
             <Route path="/home" element={<Home />} />
            <Route path="/homev" element={<Homev  />} />
            <Route path="/car" element={<HomeCar />} />
            <Route path="/hotel" element={<HomeHotel />} />
            <Route path="/space" element={<HomeSpace />} />
            <Route path="/tour" element={<HomeTour />} />
            <Route path="/agency" element={<HomeTourAgency />} />
            {/* <Route path="/pages" element={<Pages />} />
            <Route path="/contact" element={<Contact />} /> */}
            
            {/* Nested routes for dropdown pages */}
            {/* <Route path="/pages/about" element={<Pages page="about" />} />
            <Route path="/pages/faq" element={<Pages page="faq" />} />
            <Route path="/pages/blog" element={<Pages page="blog" />} /> */}
            
            {/* 404 page */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </main>

        {/* Footer would go here */}
        <footer className="bg-gray-100 py-6">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© {new Date().getFullYear()} Booking Core. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
    </>
  )
}

export default App
