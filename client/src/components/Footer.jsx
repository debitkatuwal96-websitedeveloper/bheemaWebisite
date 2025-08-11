import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-4">Get Updates & More</h3>
            <p className="text-gray-400 mb-6">Thoughtful thoughts to your inbox</p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="flex-grow px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* NEED HELP? */}
          <div>
            <h4 className="text-lg font-semibold mb-4">NEED HELP?</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Call Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">+ 00 222 44 5678</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Email for Us</a></li>
              <li><a href="mailto:hello@yoursite.com" className="text-gray-400 hover:text-white transition-colors">hello@yoursite.com</a></li>
            </ul>
          </div>
          
          {/* COMPANY */}
          <div>
            <h4 className="text-lg font-semibold mb-4">COMPANY</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Community Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Rewards</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Work with Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Meet the Team</a></li>
            </ul>
          </div>
          
          {/* SUPPORT */}
          <div>
            <h4 className="text-lg font-semibold mb-4">SUPPORT</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Account</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Legal</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Affiliate Program</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          {/* SETTINGS */}
          <div>
            <h4 className="text-lg font-semibold mb-4">SETTINGS</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Setting 1</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Setting 2</a></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 mb-4 md:mb-0">Copyright © 2025 All Rights Reserved.</p>
          <p className="text-gray-400">Booking Core</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;