import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ServiceProviderSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    age: "",
    address: "",
    service: "",
    city: "",
    state: "",
    qualification: "",
  });

  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // State → Cities mapping
  const indiaStates = {
    Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
    Karnataka: ["Bangalore", "Mysore", "Mangalore", "Hubli"],
    TamilNadu: ["Chennai", "Coimbatore", "Madurai", "Salem"],
    Delhi: ["Delhi"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
    Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
    WestBengal: ["Kolkata", "Durgapur", "Siliguri"],
    Punjab: ["Amritsar", "Ludhiana", "Jalandhar"],
    Haryana: ["Gurgaon", "Faridabad", "Panipat"],
    UttarPradesh: ["Lucknow", "Kanpur", "Noida", "Agra"],
    Other: ["Other"],
  };

  const stateOptions = Object.keys(indiaStates);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
      if (name === "state") {
      setFormData((prev) => ({
        ...prev,
        state: value,
        city: indiaStates[value][0] || "", // default first city
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validatePassword = (password) => /^[A-Z](?=.*[\W_]).{7,}$/.test(password);

  const handleSubmit = async(e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.phoneNumber) newErrors.phoneNumber = "Phone number is required.";
    if (!validatePassword(formData.password))
      newErrors.password =
        "Password must start with a capital letter, include at least one special character, and be at least 8 characters long.";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";
    if (!formData.age) newErrors.age = "Age is required.";
    if (!formData.service) newErrors.service = "Service type is required.";
    if (!formData.city) newErrors.city = "City is required.";
    if (!formData.state) newErrors.state = "State is required.";
    if (!formData.qualification) newErrors.qualification = "Qualification is required.";
    if (!formData.address) newErrors.address = "Address is reequired.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await axios.post("http://localhost:6498/api/provider/signup",formData);

        //save the provider in local storage
        localStorage.setItem("provider",JSON.stringify(response.data));
        alert("Signup Successfuly")
        navigate("/provider/home")
      }catch(err) {
        const errormessage = err.response ? err.response.data : err.message;
        alert("SignUp Failed: "+ errormessage);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 py-15 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-700 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-700 opacity-20 rounded-full blur-2xl animate-pulse z-0" />

      <div className="relative z-10 w-full max-w-6xl bg-gray-900 bg-opacity-60 backdrop-blur-md p-10 rounded-xl shadow-xl border border-gray-800">
        <h2 className="text-3xl font-bold mb-8 text-center">Service Provider Sign Up</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Name */}
          <div>
            <label className="block mb-1 text-gray-300">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="John Doe"
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-1 text-gray-300">Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="+91 98765 43210"
            />
            {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
          </div>

          {/* Age */}
          <div>
            <label className="block mb-1 text-gray-300">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="25"
            />
            {errors.age && <p className="text-red-400 text-sm mt-1">{errors.age}</p>}
          </div>

          {/* Address */}
          <div>
            <label className="block mb-1 text-gray-300">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Lane 1, Edgebaston, Britain"
            />
            {errors.qualification && <p className="text-red-400 text-sm mt-1">{errors.qualification}</p>}
          </div>          

          {/* Password */}
          <div className="relative">
            <label className="block mb-1 text-gray-300">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 pr-12 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="••••••••"
            />
            <span
              className="absolute right-4 top-10 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </span>
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block mb-1 text-gray-300">Confirm Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 pr-12 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="••••••••"
            />
            <span
              className="absolute right-4 top-10 text-gray-400 cursor-pointer"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
            </span>
            {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>

          {/* Service Dropdown */}
<div>
  <label className="block mb-1 text-gray-300">Service</label>
  <select
    name="service"
    value={formData.service}
    onChange={handleChange}
    className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
  >
    <option value="">-- Select Service --</option>

    <optgroup label="Home Care Services">
      <option value="House Cleaning">House Cleaning</option>
      <option value="Mattress Cleaning">Mattress Cleaning</option>
      <option value="Sofa Cleaning">Sofa Cleaning</option>
      <option value="Carpet Cleaning">Carpet Cleaning</option>
      <option value="Deep Cleaning">Deep Cleaning</option>
      <option value="Window Cleaning">Window Cleaning</option>
      <option value="Curtain Cleaning">Curtain Cleaning</option>
      <option value="Upholstery Cleaning">Upholstery Cleaning</option>
      <option value="Pool Cleaning">Pool Cleaning</option>
      <option value="Pest Control">Pest Control</option>
    </optgroup>

    <optgroup label="Repairs & Maintenance">
      <option value="Plumbing">Plumbing</option>
      <option value="Electrical Work">Electrical Work</option>
      <option value="AC Repair">AC Repair</option>
      <option value="Refrigerator Repair">Refrigerator Repair</option>
      <option value="Washing Machine Repair">Washing Machine Repair</option>
      <option value="TV Repair">TV Repair</option>
      <option value="Appliance Repair">Appliance Repair</option>
      <option value="Computer Repair">Computer Repair</option>
      <option value="Mobile Repair">Mobile Repair</option>
      <option value="Car Repair">Car Repair</option>
      <option value="Bike Repair">Bike Repair</option>
      <option value="Locksmith">Locksmith</option>
    </optgroup>

    <optgroup label="Installation & Setup">
      <option value="WiFi Installation">WiFi Installation</option>
      <option value="TV Mounting">TV Mounting</option>
      <option value="Solar Panel Installation">Solar Panel Installation</option>
      <option value="CCTV Installation">CCTV Installation</option>
      <option value="Water Heater / Geyser Installation">Water Heater / Geyser Installation</option>
      <option value="Home Theater Setup">Home Theater Setup</option>
      <option value="Sound System Setup">Sound System Setup</option>
      <option value="Gas Stove / Chimney Installation">Gas Stove / Chimney Installation</option>
    </optgroup>

    <optgroup label="Moving & Delivery">
      <option value="Packers & Movers">Packers & Movers</option>
      <option value="Furniture Assembly">Furniture Assembly</option>
      <option value="Grocery Delivery">Grocery Delivery</option>
      <option value="Pharmacy Delivery">Pharmacy Delivery</option>
      <option value="Courier & Parcel">Courier & Parcel</option>
      <option value="Laundry Pickup & Delivery">Laundry Pickup & Delivery</option>
    </optgroup>

    <optgroup label="Personal & Family Care">
      <option value="Babysitting">Babysitting</option>
      <option value="Elderly Care">Elderly Care</option>
      <option value="Pet Sitting">Pet Sitting</option>
      <option value="Dog Walking">Dog Walking</option>
      <option value="Cooking Services">Cooking Services</option>
      <option value="Personal Chef">Personal Chef</option>
    </optgroup>

    <optgroup label="Beauty, Wellness & Fitness">
      <option value="Hairdresser at Home">Hairdresser at Home</option>
      <option value="Makeup Artist">Makeup Artist</option>
      <option value="Massage Therapist">Massage Therapist</option>
      <option value="Fitness Trainer / Yoga">Fitness Trainer / Yoga</option>
    </optgroup>

    <optgroup label="Professional & Specialist">
      <option value="Tutoring">Tutoring</option>
      <option value="Legal Consultation">Legal Consultation</option>
      <option value="Tax & Accounting">Tax & Accounting</option>
      <option value="Photographer & Videographer">Photographer & Videographer</option>
    </optgroup>

    <optgroup label="Other">
      <option value="Custom Service">Custom Service</option>
    </optgroup>
  </select>
  {errors.service && <p className="text-red-400 text-sm mt-1">{errors.service}</p>}
</div>


          {/* State Dropdown */}
          <div>
            <label className="block mb-1 text-gray-300">State</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">-- Select State --</option>
              {stateOptions.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            {errors.state && <p className="text-red-400 text-sm mt-1">{errors.state}</p>}
          </div>

          {/* City Dropdown */}
          <div>
            <label className="block mb-1 text-gray-300">City</label>
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">-- Select City --</option>
              {formData.state &&
                indiaStates[formData.state].map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
            </select>
            {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city}</p>}
          </div>

          {/* Qualification */}
          <div>
            <label className="block mb-1 text-gray-300">Qualification</label>
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="B.Sc / Diploma / MBA"
            />
            {errors.qualification && <p className="text-red-400 text-sm mt-1">{errors.qualification}</p>}
          </div>
        </form>

        {/* Submit Button */}
        <div className="mt-10 ml-105">
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-60 bg-emerald-600 text-white font-semibold py-3 rounded-md transition-all duration-300 ease-in-out shadow-md hover:brightness-110 hover:shadow-xl active:scale-95 active:brightness-105"
          >
            Sign Up
          </button>
        </div>

        {/* Links */}
        <div className="mt-6 text-sm text-center text-gray-400">
          Already have an account?{" "}
          <Link to="/user/login" className="text-indigo-400 hover:underline">
            Login
          </Link>
        </div>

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

export default ServiceProviderSignup;
