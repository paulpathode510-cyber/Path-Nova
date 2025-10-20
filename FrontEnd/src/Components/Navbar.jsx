import React, { useState } from 'react';
import { FiBell } from 'react-icons/fi';
import logo from '../assets/PathNova2.jpg';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate()

  return (
    <nav className="w-full flex items-center justify-between px-10 py-5 text-white bg-transparent">
      {/* Left: Logo */}
      <div className="flex-shrink-0">
        <img
          src={logo}
          alt="Logo"
          className="h-16 w-16 object-cover rounded-md scale-110"
        />
      </div>

      {/* Center: Navigation Links */}
      <div className="flex items-center space-x-16 text-base font-medium">
        <Link to="/home" className="hover:underline">Home</Link>
        <Link to="/services" className="hover:underline">Services</Link>
        <Link to="/profile" className="hover:underline">Profile</Link>
        <a href="#" className="hover:underline">Contact</a>
      </div>

      {/* Right: Search, Icons, Logout */}
      <div className="flex items-center space-x-6">
        {/* Search Box */}
        <div className="flex items-center space-x-3">
          <button className="text-white font-medium border border-white px-4 py-2 rounded-md"
          onClick={() => navigate('/book-now-service')}
          >
            Book service now
          </button>
        </div>

        {/* Bell Icon */}
        <div className="relative cursor-pointer hover:text-indigo-400">
          <FiBell className="text-xl" />
          {/* Red dot indicator */}
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>

        {/* Logout Button */}
        <button className="text-white font-medium hover:underline">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
