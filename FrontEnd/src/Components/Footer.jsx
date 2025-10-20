import React from 'react';
import {
  FaInstagram,
  FaLinkedinIn,
  FaDiscord,
  FaYoutube,
  FaTwitter,
} from 'react-icons/fa';
import logo from '../assets/PathNova2.jpg'

const Footer = () => {
  return (
    <footer className="bg-black text-white px-10 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + Socials */}
        <div>
          <div className="mb-4">
            <img
              src={logo}
              alt="PahtNova"
              className="h-12 w-12 object-cover"
            />
          </div>
          <p className="mb-4 text-sm text-gray-300">Let's connect with our socials</p>
          <div className="flex space-x-4 text-2xl text-white">
            <FaInstagram className="hover:text-pink-400 cursor-pointer" />
            <FaLinkedinIn className="hover:text-blue-500 cursor-pointer" />
            <FaDiscord className="hover:text-indigo-500 cursor-pointer" />
            <FaYoutube className="hover:text-red-500 cursor-pointer" />
            <FaTwitter className="hover:text-blue-400 cursor-pointer" />
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="font-semibold text-white mb-4">COMPANY</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Support</a></li>
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Terms and Condition</a></li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h3 className="font-semibold text-white mb-4">For Customers</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:underline">PathNova Reviews</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-white mb-4">Get In Touch</h3>
          <div className="text-sm text-gray-300 space-y-2">
            <div>
              <p>Online: 11am – 8pm</p>
              <p className="text-white font-medium">+91 9373342988</p>
            </div>
            <div>
              <p>paulpathode510@gmail.com</p>
            </div>
            <div>
              <p>Plot No:110, Jai Hind Nagar, Bhandara Road</p>
              <p>Nagpur, Maharashtra, 440035</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
        <p>
          Copyright © {new Date().getFullYear()} PathNova<br />
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
