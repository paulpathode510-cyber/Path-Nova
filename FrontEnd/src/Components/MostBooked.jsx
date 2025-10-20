import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import tutorImg from "../assets/tutor.webp";
import massageImg from "../assets/massage.webp";
import acRepairImg from "../assets/AcRepair.webp";
import cleanerImg from "../assets/HomeCleaner.webp";
import electrician from "../assets/Electrician.webp";
import pestcontroller from "../assets/Pestcontroll.webp";

// Service images wrapper to handle smooth loading
const ServiceImage = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-56 rounded-t-xl overflow-hidden bg-gray-800">
      {/* Placeholder while image loads */}
      {!loaded && <div className="absolute inset-0 bg-gray-700 animate-pulse" />}
      
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover rounded-t-xl transition-opacity duration-700 ease-in-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

// Services data
const services = [
  { title: "AC Repair", img: acRepairImg, price: 899, rating: 4.7 },
  { title: "Home Cleaning", img: cleanerImg, price: 499, rating: 4.5 },
  { title: "Electrician", img: electrician, price: 349, rating: 4.6 },
  { title: "Massage at Home", img: massageImg, price: 999, rating: 4.8 },
  { title: "Tutoring", img: tutorImg, price: 799, rating: 4.4 },
  { title: "Pest Control", img: pestcontroller, price: 1099, rating: 4.2 },
];

const MostBooked = () => {
  return (
    <section className="relative px-6 md:px-20 py-16 bg-transparent text-white overflow-hidden">
      <h2 className="text-4xl font-bold mb-10 text-center text-white">
        Most Booked Services
      </h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-gray-900 rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
          >
            {/* Use ServiceImage wrapper for smooth loading */}
            <ServiceImage src={service.img} alt={service.title} />
            
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <div className="flex items-center justify-between text-sm text-gray-300">
                <span className="text-emerald-400 font-medium">
                  ₹{service.price}
                </span>
                <span className="flex items-center gap-1 text-yellow-400">
                  <FaStar />
                  {service.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MostBooked;
