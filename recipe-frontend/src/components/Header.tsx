import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const router = useRouter();
  const { isLoggedIn, logout } = useAuth();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showAdminDropdown, setShowAdminDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Navigation items with their paths
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Recipes", path: "/recipes/recipes" },
    { name: "Nutrition & Health", path: "/nutrition" },
    { name: "Meal Planner", path: "/meal-planner" },
    { name: "Community", path: "/community" },
    { name: "Contact & Support", path: "/contact" },
  ];

  // Check if a nav item is active
  const isActive = (path: string) => {
    return router.pathname === path;
  };

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => router.push('/authentication/login');
  const handleSignup = () => router.push('/authentication/signup');
  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push({
        pathname: '/recipes/search',
        query: { query: searchTerm.trim() }
      });
      setSearchTerm('');
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
      {/* Top Row */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left: Website Name */}
          <div className="mb-3 md:mb-0 flex items-center">
            <h1 className="text-3xl font-bold font-serif text-[#df321b]">Cooking BD</h1>
          </div>
          
          {/* Center: Search Box */}
          <div className="flex-grow max-w-xl mx-4 mb-3 md:mb-0">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="What would you like to cook?"
                  className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#df321b] shadow-sm text-black caret-black"
                />
              </div>
            </form>
          </div>
          
          {/* Right: Buttons */}
          <div className="flex space-x-2">
            {!isLoggedIn ? (
              <>
                <button 
                  onClick={handleLogin}
                  className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 font-bold text-black transition-colors duration-200 shadow-sm"
                >
                  Log in
                </button>
                <button 
                  onClick={handleSignup}
                  className="px-4 py-2 text-sm bg-[#df321b] text-white rounded-lg hover:bg-[#c42a16] font-bold transition-colors duration-200 shadow-md"
                >
                  Create Account
                </button>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold"
              >
                Log out
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Navigation Menu */}
      <div className="container mx-auto px-4">
        <nav className="flex flex-wrap justify-between items-center py-3">
          {/* Left-aligned navigation */}
          <div className="flex flex-wrap">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`mr-6 font-medium flex items-center transition-colors ${
                  isActive(item.path)
                    ? 'text-[#df321b] font-bold border-b-2 border-[#df321b] pb-1'
                    : 'text-gray-800 hover:text-[#df321b]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          
          {/* Right-aligned dropdowns */}
          <div className="flex flex-wrap space-x-4">
            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center text-gray-800 hover:text-[#df321b] font-medium group"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                onBlur={() => setTimeout(() => setShowProfileDropdown(false), 200)}
              >
                <div className="flex items-center justify-center w-8 h-8 bg-[#df321b] rounded-full mr-2">
                  <span className="text-white text-sm">👤</span>
                </div>
                <span className="font-medium group-hover:text-[#df321b]"></span>
              </button>
              
              {showProfileDropdown && (
                <div 
                  className="absolute right-0 mt-2 w-56 rounded-lg shadow-xl z-10 overflow-hidden"
                  style={{ backgroundColor: '#df321b' }}
                >
                  <div className="p-1">
                    <Link 
                      href="/profile" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      View Profile
                    </Link>
                    <Link 
                      href="/profile/edit" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      Edit Profile
                    </Link>
                    <Link 
                      href="/profile/avatar" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      Change Avatar
                    </Link>
                    <Link 
                      href="/authentication/forgot-password" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      Update Password
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            {/* Admin Panel Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center text-gray-800 hover:text-[#df321b] font-medium group"
                onClick={() => setShowAdminDropdown(!showAdminDropdown)}
                onBlur={() => setTimeout(() => setShowAdminDropdown(false), 200)}
              >
                <div className="flex items-center justify-center w-8 h-8 bg-[#df321b] rounded-full mr-2">
                  <span className="text-white text-sm">🛠️</span>
                </div>
                <span className="font-medium group-hover:text-[#df321b]"></span>
              </button>
              
              {showAdminDropdown && (
                <div 
                  className="absolute right-0 mt-2 w-56 rounded-lg shadow-xl z-10 overflow-hidden"
                  style={{ backgroundColor: '#df321b' }}
                >
                  <div className="p-1">
                    <Link 
                      href="/admin/users" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      User Management
                    </Link>
                    <Link 
                      href="/admin/content" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      Content Moderation
                    </Link>
                    <Link 
                      href="/admin/analytics" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      Analytics Dashboard
                    </Link>
                    <Link 
                      href="/admin/settings" 
                      className="block px-4 py-3 text-white hover:bg-[#c42a16] rounded-md transition-colors"
                    >
                      System Settings
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
      
      {/* Horizontal Line Below Navigation */}
      <div className="border-b border-gray-200"></div>
    </header>
  );
};

export default Header;