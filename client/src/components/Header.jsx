// import { useState } from 'react';
// import { 
//   Facebook, Linkedin, Mail, Globe, DollarSign, 
//   Home, Hotel, Map, Star, Car, PartyPopper, Plane, 
//   FileText, Phone, LogIn, UserPlus, Menu, X 
// } from 'lucide-react';


  
// export default function Header() {
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const toggleDropdown = (item) => {
//     setActiveDropdown(activeDropdown === item ? null : item);
//   };

//   const navItems = [
//     { name: 'Home', icon: <Home className="w-4 h-4" />, dropdown: true },
//     { name: 'Hotel', icon: <Hotel className="w-4 h-4" />, dropdown: true },
//     { name: 'Tours', icon: <Map className="w-4 h-4" />, dropdown: true },
//     { name: 'Space', icon: <Star className="w-4 h-4" />, dropdown: true },
//     { name: 'Car', icon: <Car className="w-4 h-4" />, dropdown: true },
//     { name: 'Event', icon: <PartyPopper className="w-4 h-4" />, dropdown: true },
//     { name: 'Flight', icon: <Plane className="w-4 h-4" />, dropdown: false },
//     { name: 'Pages', icon: <FileText className="w-4 h-4" />, dropdown: true },
//     { name: 'Contact', icon: <Phone className="w-4 h-4" />, dropdown: false },
//   ];

//   return (
//     <>
//       <header className="sticky top-0 z-50">
//       {/* Top Header */}
//       <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-gray-200 px-4 py-2">
//         <div className="container mx-auto flex flex-wrap items-center justify-between">
//           {/* Left Side - Social & Email */}
//           <div className="flex items-center space-x-4">
//             <div className="flex space-x-2">
//               <a href="#" className="hover:text-white transition-colors">
//                 <Facebook className="w-4 h-4" />
//               </a>
//               <a href="#" className="hover:text-white transition-colors">
//                 <Linkedin className="w-4 h-4" />
//               </a>
//               <a href="#" className="hover:text-white transition-colors">
//                 <Mail className="w-4 h-4" />
//               </a>
//             </div>
//             <span className="hidden md:inline-block text-xs">
//               softwarestore.biz@gmail.com
//             </span>
//           </div>

//           {/* Right Side - Settings & Auth */}
//           <div className="flex items-center space-x-4">
//             <div className="hidden md:flex items-center space-x-2">
//               <div className="flex items-center space-x-1 cursor-pointer hover:text-white">
//                 <DollarSign className="w-4 h-4" />
//                 <span className="text-xs">USD</span>
//               </div>
//               <div className="flex items-center space-x-1 cursor-pointer hover:text-white">
//                 <Globe className="w-4 h-4" />
//                 <span className="text-xs">English</span>
//               </div>
//             </div>
//             <div className="md:hidden">
//               <button className="p-1">
//                 <Menu className="w-5 h-5" onClick={() => setMobileMenuOpen(true)} />
//               </button>
//             </div>
//             <div className="flex space-x-2">
//               <button className="bg-blue-700 hover:bg-blue-600 rounded-md px-3 py-1 text-xs flex items-center space-x-1">
//                 <LogIn className="w-3 h-3" />
//                 <span>Login</span>
//               </button>
//               <button className="bg-blue-500 hover:bg-blue-400 rounded-md px-3 py-1 text-xs flex items-center space-x-1">
//                 <UserPlus className="w-3 h-3" />
//                 <span>Sign Up</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <nav className="bg-white shadow-md">
//         <div className="container mx-auto px-4 py-3 flex justify-between items-center">
//           {/* Logo */}
//           <div className="flex items-center">
//             <h1 className="text-xl font-bold text-blue-800">Booking Core</h1>
//             <span className="ml-2 text-xs text-gray-500 hidden sm:inline">Your Travel Companion</span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex space-x-6">
//             {navItems.map((item) => (
//               <div key={item.name} className="relative group">
//                 <button 
//                   className={`flex items-center space-x-1 text-sm font-medium hover:text-blue-500 transition-colors ${activeDropdown === item.name ? 'text-blue-500' : 'text-gray-700'}`}
//                   onClick={() => item.dropdown && toggleDropdown(item.name)}
//                 >
//                   {item.icon}
//                   <span>{item.name}</span>
//                 </button>
//                 {item.dropdown && (
//                   <div className={`absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 ${activeDropdown === item.name ? 'block' : 'hidden'} group-hover:block`}>
//                     <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-500">Option 1</a>
//                     <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-500">Option 2</a>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Mobile Menu Button */}
//           <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
//             <Menu className="w-6 h-6 text-gray-700" />
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Menu */}
//       {mobileMenuOpen && (
//         <div className="fixed inset-0 z-50 overflow-y-auto">
//           <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)}></div>
//           <div className="fixed top-0 right-0 w-4/5 max-w-xs h-full bg-white shadow-xl">
//             <div className="flex justify-between items-center p-4 border-b">
//               <h2 className="text-lg font-semibold text-blue-800">Booking Core</h2>
//               <button onClick={() => setMobileMenuOpen(false)}>
//                 <X className="w-6 h-6 text-gray-500" />
//               </button>
//             </div>
            
//             <div className="p-4">
//               <div className="mb-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center space-x-1 cursor-pointer">
//                     <DollarSign className="w-4 h-4" />
//                     <span className="text-sm">USD</span>
//                   </div>
//                   <div className="flex items-center space-x-1 cursor-pointer">
//                     <Globe className="w-4 h-4" />
//                     <span className="text-sm">English</span>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   <button className="flex-1 bg-blue-700 hover:bg-blue-600 rounded-md px-3 py-2 text-sm flex items-center justify-center space-x-1">
//                     <LogIn className="w-4 h-4" />
//                     <span>Login</span>
//                   </button>
//                   <button className="flex-1 bg-blue-500 hover:bg-blue-400 rounded-md px-3 py-2 text-sm flex items-center justify-center space-x-1">
//                     <UserPlus className="w-4 h-4" />
//                     <span>Sign Up</span>
//                   </button>
//                 </div>
//               </div>

//               <nav className="space-y-2">
//                 {navItems.map((item) => (
//                   <div key={item.name}>
//                     <button
//                       className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md ${activeDropdown === item.name ? 'bg-blue-50 text-blue-500' : 'text-gray-700 hover:bg-gray-100'}`}
//                       onClick={() => item.dropdown && toggleDropdown(item.name)}
//                     >
//                       <div className="flex items-center space-x-2">
//                         {item.icon}
//                         <span>{item.name}</span>
//                       </div>
//                       {item.dropdown && (
//                         <svg className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                         </svg>
//                       )}
//                     </button>
//                     {item.dropdown && activeDropdown === item.name && (
//                       <div className="pl-8 py-2 space-y-2">
//                         <a href="#" className="block px-3 py-1 text-sm text-gray-600 hover:text-blue-500">Option 1</a>
//                         <a href="#" className="block px-3 py-1 text-sm text-gray-600 hover:text-blue-500">Option 2</a>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </nav>

//               <div className="mt-8 pt-4 border-t">
//                 <div className="flex justify-center space-x-4">
//                   <a href="#" className="text-gray-500 hover:text-blue-500">
//                     <Facebook className="w-5 h-5" />
//                   </a>
//                   <a href="#" className="text-gray-500 hover:text-blue-500">
//                     <Linkedin className="w-5 h-5" />
//                   </a>
//                   <a href="#" className="text-gray-500 hover:text-blue-500">
//                     <Mail className="w-5 h-5" />
//                   </a>
//                 </div>
//                 <p className="mt-2 text-center text-xs text-gray-500">
//                   softwarestore.biz@gmail.com
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//     </>
//   )
// }

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, Linkedin, Mail, Globe, DollarSign, 
  Home, Hotel, Map, Star, Car, PartyPopper, Plane, 
  FileText, Phone, LogIn, UserPlus, Menu, X, ChevronDown, ChevronRight
} from 'lucide-react';
import logo from '../assets/images/Bheema.png'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const toggleDropdown = (item) => {
    setActiveDropdown(activeDropdown === item ? null : item);
  };

  const toggleMobileDropdown = (item) => {
    setMobileDropdown(mobileDropdown === item ? null : item);
  };

  const navItems = [
    { 
      name: 'Home', 
      icon: <Home className="w-4 h-4" />, 
      dropdown: [
        { name: 'Homepage', link: '/' },
        { name: 'Homepage 2', link: '/homev' },
        { name: 'Home Hotel', link: '/hotel' },
        { name: 'Home Tour Agency', link: '/agency' },
        { name: 'Home Tour', link: '/tour' },
        { name: 'Home Space', link: '/space' },
        { name: 'Home Car', link: '/car' }
      ]
    },
    { 
      name: 'Hotel', 
      icon: <Hotel className="w-4 h-4" />, 
      dropdown: [
        { name: 'Hotel List', link: '/hotel-list' },
        { name: 'Hotel Map', link: '/hotel-map' },
        { name: 'Hotel Detail', link: '/hotel-detail' }
      ]
    },
    { 
      name: 'Tours', 
      icon: <Map className="w-4 h-4" />, 
      dropdown: [
        { name: 'Tour List', link: '/tour-list' },
        { name: 'Tour Map', link: '/tour-map' },
        { name: 'Tour Detail', link: '/tour-detail' }
      ]
    },
    { 
      name: 'Space', 
      icon: <Star className="w-4 h-4" />, 
      dropdown: [
        { name: 'Space List', link: '/space-list' },
        { name: 'Space Map', link: '/space-map' },
        { name: 'Space Detail', link: '/space-detail' }
      ]
    },
    { 
      name: 'Car', 
      icon: <Car className="w-4 h-4" />, 
      dropdown: [
        { name: 'Car List', link: '/car-list' },
        { name: 'Car Map', link: '/car-map' },
        { name: 'Car Detail', link: '/car-detail' }
      ]
    },
    { 
      name: 'Event', 
      icon: <PartyPopper className="w-4 h-4" />, 
      dropdown: [
        { name: 'Event List', link: '/event-list' },
        { name: 'Event Map', link: '/event-map' },
        { name: 'Event Detail', link: '/event-detail' }
      ]
    },
    { 
      name: 'Flight', 
      icon: <Plane className="w-4 h-4" />, 
      dropdown: false,
      link: '/flight'
    },
    { 
      name: 'Pages', 
      icon: <FileText className="w-4 h-4" />, 
      dropdown: [
        { name: 'News List', link: '/news' },
        { name: 'News Details', link: '/news-details' },
        { name: 'Location Details', link: '/location-details' },
        { name: 'Become Vendor', link: '/become-vendor' }
      ]
    },
    { 
      name: 'Contact', 
      icon: <Phone className="w-4 h-4" />, 
      dropdown: false,
      link: '/contact'
    }
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Top Header - Compact Version */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-gray-200 px-4 py-1 ">
        <div className="container mx-auto flex items-center justify-between p-2 text-6xl">
          {/* Left Side - Social Icons Only */}
          <div className="flex items-center space-x-2">
            <a href="#" className="hover:text-white transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Right Side - Compact Settings & Auth */}
          <div className="flex items-center space-x-3 text-4xl">
            <div className="flex items-center space-x-1 text-xs">
              <DollarSign className="w-3 h-6" />
              <span>USD</span>
              
            </div>
            <div className="flex items-center space-x-1 text-xs">
              <Globe className="w-3 h-3" />
              <span>EN</span>
            </div>
            <button className="text-xs hover:text-white">
              Login
            </button>
            <button className="bg-blue-500 hover:bg-blue-400 rounded px-2 py-1 text-xs">
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar - Modern Design */}
      <nav className="bg-white shadow-sm p-3">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center p-10">
          {/* Logo - Centered with tagline below */}
          
       <div className="flex items-center gap-2">
  <img src={logo} alt="Booking Core Logo" className="w-15 h-15 object-contain" />
  <div className="flex flex-col">
    <Link to="/">
    <h1 className="text-3xl font-bold text-blue-800">Booking Core</h1>
    <span className="text-xs text-gray-500">Ultimate Booking System</span>
    </Link>
  </div>
</div>



          {/* Desktop Navigation - Cleaner Look */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <div className="flex items-center">
                  <a 
                    href={item.link || '#'}
                    className={`px-3 py-2 text-sm font-medium flex items-center space-x-1 ${activeDropdown === item.name ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
                    onClick={(e) => item.dropdown && (e.preventDefault(), toggleDropdown(item.name))}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </a>
                  {item.dropdown && (
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180 text-blue-600' : 'text-gray-400'}`} />
                  )}
                </div>
                
                {item.dropdown && (
                  <div className={`absolute left-0 mt-1 w-56 bg-white rounded-lg shadow-xl z-20 border border-gray-100 ${activeDropdown === item.name ? 'block' : 'hidden'} group-hover:block`}>
                    {item.dropdown.map((subItem) => (
                      <a 
                        key={subItem.name} 
                        href={subItem.link}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 border-b border-gray-100 last:border-0"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button - Modern Circle */}
          <button 
            className="lg:hidden p-2 rounded-full bg-gray-100 hover:bg-gray-200"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-70" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform">
            <div className="flex justify-between items-center p-4 border-b">
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-blue-800">Booking Core</h2>
                <span className="text-xs text-gray-500">Ultimate Booking System</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="h-[calc(100%-60px)] overflow-y-auto">
              <nav className="space-y-1 p-4">
                {navItems.map((item) => (
                  <div key={item.name} className="border-b border-gray-100 last:border-0">
                    <button
                      className={`w-full flex justify-between items-center px-3 py-3 text-left ${mobileDropdown === item.name ? 'text-blue-600' : 'text-gray-700'}`}
                      onClick={() => item.dropdown ? toggleMobileDropdown(item.name) : window.location.href = item.link}
                    >
                      <div className="flex items-center space-x-2">
                        {item.icon}
                        <span className="font-medium">{item.name}</span>
                      </div>
                      {item.dropdown && (
                        <ChevronRight className={`w-4 h-4 transition-transform ${mobileDropdown === item.name ? 'rotate-90' : ''}`} />
                      )}
                    </button>
                    
                    {item.dropdown && mobileDropdown === item.name && (
                      <div className="pl-8 py-1 space-y-1">
                        {item.dropdown.map((subItem) => (
                          <a 
                            key={subItem.name}
                            href={subItem.link}
                            className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              <div className="p-4 border-t border-gray-200 mt-4">
                <div className="flex justify-center space-x-4 mb-3">
                  <a href="#" className="text-gray-500 hover:text-blue-600">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-center text-xs text-gray-500">
                  softwarestore.biz@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
