import React from 'react';
import { FaBroom, FaHammer, FaLaptop, FaFan, FaPlug, FaPaintRoller, FaHandsHelping, FaCar, FaLeaf, FaUtensils, FaPaw, FaShoppingCart, FaChalkboardTeacher, FaTruck, FaWifi, FaBaby, FaTooth, FaBed, FaTshirt, FaCouch, FaDog, FaKey, FaTools, FaPhoneAlt,FaPlus } from 'react-icons/fa';

const services = [
  { name: 'House Cleaning', icon: <FaBroom /> },
  { name: 'Plumbing', icon: <FaHammer /> },
  { name: 'Computer Repair', icon: <FaLaptop /> },
  { name: 'AC Repair', icon: <FaFan /> },
  { name: 'Electrical Work', icon: <FaPlug /> },
  { name: 'Painting', icon: <FaPaintRoller /> },
  { name: 'Home Assistance', icon: <FaHandsHelping /> },
  { name: 'Car Repair', icon: <FaCar /> },
  { name: 'Gardening', icon: <FaLeaf /> },
  { name: 'Cooking Services', icon: <FaUtensils /> },
  { name: 'Pet Sitting', icon: <FaPaw /> },
  { name: 'Grocery Delivery', icon: <FaShoppingCart /> },
  { name: 'Tutoring', icon: <FaChalkboardTeacher /> },
  { name: 'Packers & Movers', icon: <FaTruck /> },
  { name: 'WiFi Installation', icon: <FaWifi /> },
  { name: 'Babysitting', icon: <FaBaby /> },
  { name: 'Dental Care', icon: <FaTooth /> },
  { name: 'Mattress Cleaning', icon: <FaBed /> },
  { name: 'Laundry', icon: <FaTshirt /> },
  { name: 'Sofa Cleaning', icon: <FaCouch /> },
  { name: 'Dog Walking', icon: <FaDog /> },
  { name: 'Locksmith', icon: <FaKey /> },
  { name: 'Appliance Repair', icon: <FaTools /> },
  { name: 'Mobile Repair', icon: <FaPhoneAlt /> },
  { name: 'Other', icon: <FaPlus/>}
];

const HomeServices = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-transparent text-white">
      <h2 className="text-4xl font-bold mb-10 text-center">
        Home Services at Your Doorstep
      </h2>
      <p className="text-center text-gray-400 mb-10 text-lg">
        What are you looking for?
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-800 p-4 rounded-lg flex flex-col items-center text-center shadow-md hover:scale-105 transition duration-300"
          >
            <div className="text-3xl mb-3">{service.icon}</div>
            <p className="text-sm font-medium">{service.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeServices;
