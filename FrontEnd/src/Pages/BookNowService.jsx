// BookNowService.jsx
import axios from "axios";
import React, { useState } from "react";

const BookNowService = () => {

  const loggeduser=JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    location: "",
    date: "",
    time: "",
    instructions: "",
    user: loggeduser
  });

  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);

  // groups with ~50 services (grouped and sequential)
  const serviceGroups = [
    {
      category: "Home Care Services",
      services: [
        { name: "House Cleaning" },
        { name: "Mattress Cleaning" },
        { name: "Sofa Cleaning" },
        { name: "Carpet Cleaning" },
        { name: "Deep Cleaning" },
        { name: "Window Cleaning" },
        { name: "Curtain Cleaning" },
        { name: "Upholstery Cleaning" },
        { name: "Pool Cleaning" },
        { name: "Pest Control" },
      ],
    },
    {
      category: "Repairs & Maintenance",
      services: [
        { name: "Plumbing" },
        { name: "Electrical Work" },
        { name: "AC Repair" },
        { name: "Refrigerator Repair" },
        { name: "Washing Machine Repair" },
        { name: "TV Repair" },
        { name: "Appliance Repair" },
        { name: "Computer Repair" },
        { name: "Mobile Repair" },
        { name: "Car Repair" },
        { name: "Bike Repair" },
        { name: "Locksmith" },
      ],
    },
    {
      category: "Installation & Setup",
      services: [
        { name: "WiFi Installation" },
        { name: "TV Mounting" },
        { name: "Solar Panel Installation" },
        { name: "CCTV Installation" },
        { name: "Water Heater / Geyser Installation" },
        { name: "Home Theater Setup" },
        { name: "Sound System Setup" },
        { name: "Gas Stove / Chimney Installation" },
      ],
    },
    {
      category: "Moving & Delivery",
      services: [
        { name: "Packers & Movers" },
        { name: "Furniture Assembly" },
        { name: "Grocery Delivery" },
        { name: "Pharmacy Delivery" },
        { name: "Courier & Parcel" },
        { name: "Laundry Pickup & Delivery" },
      ],
    },
    {
      category: "Personal & Family Care",
      services: [
        { name: "Babysitting" },
        { name: "Elderly Care" },
        { name: "Pet Sitting" },
        { name: "Dog Walking" },
        { name: "Cooking Services" },
        { name: "Personal Chef" },
      ],
    },
    {
      category: "Beauty, Wellness & Fitness",
      services: [
        { name: "Hairdresser at Home" },
        { name: "Makeup Artist" },
        { name: "Massage Therapist" },
        { name: "Fitness Trainer / Yoga" },
      ],
    },
    {
      category: "Professional & Specialist",
      services: [
        { name: "Tutoring" },
        { name: "Legal Consultation" },
        { name: "Tax & Accounting" },
        { name: "Photographer & Videographer" },
      ],
    },
    {
      category: "Other",
      services: [
        {name: "Custom Service"}
      ]
    }
  ];


  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validatePhone = (p) => /^\+?\d{7,15}$/.test(p);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.phone) newErrors.phone = "Phone is required.";
    else if (!validatePhone(formData.phone))
      newErrors.phone = "Enter a valid phone number.";
    if (!formData.service) newErrors.service = "Please select a service.";
    if (!formData.location) newErrors.location = "Location is required.";
    if (!formData.date) newErrors.date = "Date is required.";
    if (!formData.time) newErrors.time = "Time is required.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
      await axios.post("http://localhost:6498/api/bookings/book",formData);
      setFormData({
        name: "",
        phone: "",
        service: "",
        location: "",
        date: "",
        time: "",
        instructions: "",
        user: loggeduser
      });
      alert("Booking Successfull")
      }catch(error) {
        alert("Booking Failed");
      }
    }
  };

  return (
    <section
      id="book-now-section"
      className="w-full py-16 px-6 flex justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white relative"
    >
      {/* decorative glows */}
      <div className="absolute -left-10 -top-10 w-72 h-72 bg-indigo-700 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-purple-700 opacity-20 rounded-full blur-2xl animate-pulse z-0" />

      <div className="relative z-10 w-full max-w-4xl bg-gray-900 bg-opacity-60 backdrop-blur-md p-8 rounded-xl shadow-xl border border-gray-800">
        <h2 className="text-3xl font-bold mb-6 text-center">Book a Service</h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Name */}
          <div>
            <label className="block mb-1 text-gray-300">Full Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-1 text-gray-300">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.phone && (
              <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Service select (with optgroups) */}
          <div>
            <label className="block mb-1 text-gray-300">Select Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">-- Select Service --</option>
              {serviceGroups.map((group) => (
                <optgroup key={group.category} label={group.category}>
                  {group.services.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.service && (
              <p className="text-red-400 text-sm mt-1">{errors.service}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block mb-1 text-gray-300">Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Address / Landmark / City"
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.location && (
              <p className="text-red-400 text-sm mt-1">{errors.location}</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block mb-1 text-gray-300">Date</label>
            <input
              type="date"
              name="date"
              min={today}
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.date && (
              <p className="text-red-400 text-sm mt-1">{errors.date}</p>
            )}
          </div>

          {/* Time */}
          <div>
            <label className="block mb-1 text-gray-300">Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.time && (
              <p className="text-red-400 text-sm mt-1">{errors.time}</p>
            )}
          </div>

          {/* Special instructions */}
          <div className="md:col-span-2">
            <label className="block mb-1 text-gray-300">
              Special Instructions
            </label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              rows={3}
              placeholder="Any access notes, materials you will provide, or special requests..."
              className="w-full px-4 py-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit button */}
          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="w-60 bg-emerald-600 text-white font-semibold py-3 rounded-md transition-all duration-300 ease-in-out shadow-md hover:brightness-110 hover:shadow-xl active:scale-95 active:brightness-105"
            >
              Book Now
            </button>
          </div>
        </form>
      </div>

      {/* Success Modal */}
      {successOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSuccessOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-gray-900 rounded-xl p-6 border border-gray-700 shadow-xl">
            <h3 className="text-xl font-bold mb-3">Booking Confirmed</h3>
            <p className="text-gray-300 mb-4">
              Your request has been submitted. Our service partner will contact
              you soon.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSuccessOpen(false)}
                className="px-4 py-2 rounded-md bg-gray-800 text-gray-200 hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BookNowService;
