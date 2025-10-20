import React from "react";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section className="relative bg-black text-white py-20 px-6 md:px-20 overflow-hidden">
      {/* Main Heading and Description */}
      <motion.div
        className="max-w-4xl mx-auto text-center space-y-6 z-10 relative"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500 text-transparent bg-clip-text">
          Welcome to <span className="text-white">PathNova</span>
        </h1>

        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Seamlessly connect with trusted service providers — whether you need a
          cleaner, a plumber, a tutor, or more. PathNova makes finding help as easy as clicking a button.
        </p>

        <p className="italic text-indigo-400 text-xl">
          “PathNova — Navigate Your Needs, Instantly.”
        </p>

      </motion.div>

      {/* Features List */}
      <motion.div
        className="mt-16 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center z-10 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2 text-purple-400">Verified Professionals</h3>
          <p className="text-white text-sm">
            Only trusted and background-checked experts on our platform.
          </p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2 text-pink-400">Fast Booking</h3>
          <p className="text-white text-sm">
            Book services in just a few taps — no lengthy forms or waiting.
          </p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2 text-indigo-400">Wide Range of Services</h3>
          <p className="text-white  text-sm">
            From home repairs to wellness and academics — all in one place.
          </p>
        </div>
      </motion.div>

      {/* Decorative Blur Elements */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-purple-700 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-[-120px] right-[-80px] w-96 h-96 bg-indigo-700 opacity-20 rounded-full blur-2xl animate-pulse z-0" />
    </section>
  );
};

export default Banner;
