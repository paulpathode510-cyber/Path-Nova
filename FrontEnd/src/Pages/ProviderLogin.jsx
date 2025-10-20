import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const ProviderLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  // ✅ Handle input change (two-way binding)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await axios.post("http://localhost:6498/api/provider/login",formData)
      localStorage.setItem("provider",JSON.stringify(response.data));
      alert("Successfully logged in")
      navigate('/home')
    }catch(err) {
      const errorMessage = err.response ? err.response.data : err.message;
      alert("Signup failed: " + errorMessage);
    }
  };

  // Animated placeholder logic
  const placeholderStrings = [
    "provider@example.com",
    "service.pro@mail.com",
    "expert@ondemandx.com",
    "trusted.provider@ondemandx.com",
  ];

  const [placeholder, setPlaceholder] = useState("");
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(true);

  useEffect(() => {
    const currentString = placeholderStrings[currentStringIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentString.length) {
      const pauseTimeout = setTimeout(() => setIsDeleting(true), 1200);
      return () => clearTimeout(pauseTimeout);
    }

    if (isDeleting && charIndex === 0) {
      setShowPlaceholder(false);
      const switchTimeout = setTimeout(() => {
        setCurrentStringIndex((prev) => (prev + 1) % placeholderStrings.length);
        setIsDeleting(false);
        setShowPlaceholder(true);
      }, 100);

      return () => clearTimeout(switchTimeout);
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setPlaceholder(currentString.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      } else {
        setPlaceholder(currentString.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentStringIndex]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-700 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-700 opacity-20 rounded-full blur-2xl animate-pulse z-0" />

      <div className="relative z-10 w-full max-w-md bg-gray-900 bg-opacity-60 backdrop-blur-md p-8 rounded-xl shadow-xl border border-gray-800">
        <h2 className="text-3xl font-bold mb-6 text-center">Login as Provider</h2>

        <form onSubmit={handleSubmit}>
          {/* Email Field with animated placeholder */}
          <div className="mb-4">
            <label className="block mb-1 text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:italic placeholder:text-gray-400 transition-all"
              placeholder={showPlaceholder ? placeholder : ""}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label className="block mb-1 text-gray-300">Password</label>
            <input
              type="password"
              name="password"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-md 
                      transition-all duration-300 ease-in-out shadow-md 
                      hover:brightness-110 hover:shadow-xl
                      active:scale-95 active:brightness-105"
          >
            Login
          </button>
        </form>

        {/* Sign-up Link */}
        <div className="mt-6 text-sm text-center text-gray-400">
          Don’t have an account?{" "}
          <Link to="/provider/signup" className="text-indigo-400 hover:underline">
            Sign up
          </Link>
        </div>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center text-sm text-gray-500 hover:text-white transition"
          >
            <span className="mr-2">←</span>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProviderLogin;
