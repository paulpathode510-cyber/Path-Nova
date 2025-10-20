import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const placeholderStrings = [
  "you@example.com",
  "john.doe@mail.com",
  "student@college.edu",
  "awesomeuser@ondemandx.com",
];



const UserLogin = () => {
  const [placeholder, setPlaceholder] = useState("");
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(true);

  const navigate = useNavigate();


const [formData,setFormData] = useState({
  email: "",
  password: ""
})


const handleChange = (e) => {
  const {name, value} = e.target;

  setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
}

  useEffect(() => {
    const currentString = placeholderStrings[currentStringIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    // When fully typed, pause before deleting
    if (!isDeleting && charIndex === currentString.length) {
      const pauseTimeout = setTimeout(() => setIsDeleting(true), 1200);
      return () => clearTimeout(pauseTimeout);
    }

    // When fully deleted, hide placeholder briefly, switch string, then show placeholder and start typing
    if (isDeleting && charIndex === 0) {
      setShowPlaceholder(false);
      const switchTimeout = setTimeout(() => {
        setCurrentStringIndex((prev) => (prev + 1) % placeholderStrings.length);
        setIsDeleting(false);
        setShowPlaceholder(true);
      }, 100); // Short delay to hide placeholder and prevent flash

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





  const handlesubmit = async(e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:6498/api/user/login",formData);

      //save user in local Storage
      localStorage.setItem("user",JSON.stringify(response.data))
        alert("logged in Successfully")
        navigate("/home")
    }catch(err) {
      const errorMessage = err.response ? err.response.data : err.message;
        alert("Signup failed: " + errorMessage);
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-700 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-700 opacity-20 rounded-full blur-2xl animate-pulse z-0" />

      <div className="relative z-10 w-full max-w-md bg-gray-900 bg-opacity-60 backdrop-blur-md p-8 rounded-xl shadow-xl border border-gray-800">
        <h2 className="text-3xl font-bold mb-6 text-center">Login as User</h2>

        <form onSubmit={handlesubmit}>
          {/* Email Field with animated placeholder */}
          <div className="mb-4">
            <label className="block mb-1 text-gray-300">Email</label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:italic placeholder:text-gray-400 transition-all"
              placeholder={showPlaceholder ? placeholder : ""}
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label className="block mb-1 text-gray-300">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="••••••••"
              name="password"
              value={formData.password}
              onChange={handleChange}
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
          <Link to='/user/signup' className="text-indigo-400 hover:underline">Sign Up</Link>
        </div>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <a
            href="/"
            className="inline-flex items-center text-sm text-gray-500 hover:text-white transition"
          >
            <span className="mr-2">←</span>
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
