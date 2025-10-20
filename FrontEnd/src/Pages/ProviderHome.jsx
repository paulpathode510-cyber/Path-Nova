  import React, { useState, useEffect } from "react";
  import axios from "axios";

  export const ProvidersHome = () => {
    // ✅ Get provider object and id from localStorage
    const provider = JSON.parse(localStorage.getItem("provider"));
    const providerId = provider?.id;
    

    const [requests, setRequests] = useState([]);
    const [filter, setFilter] = useState("");

    useEffect(() => {
      fetchRequests();
    }, []);

    const fetchRequests = async () => {
      try {
        const response = await axios.get("http://localhost:6498/api/bookings/pending");
        setRequests(response.data);
      } catch (error) {
        alert("Error fetching requests");
        setRequests([]);
      }
    };

    const [loadingId, setLoadingId] = useState(null);

  const handleAccept = async (bookingId) => {
    if (!providerId) {
      alert("Provider not logged in!");
      return;
    }

    setLoadingId(bookingId); // mark this request as loading
    try {
      await axios.put("http://localhost:6498/api/bookings/accepted", {
        bookingid: bookingId,
        providerId: providerId
      },{ headers: { "Content-Type": "application/json" }, responseType: "text" });
      fetchRequests();
    } catch (error) {
      alert("Error accepting booking");
    } finally {
      setLoadingId(null);
    }
  };


    const filteredRequests = requests.filter(r => !filter || r.service === filter);

    // ... your existing JSX below

    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black px-6 py-6 flex flex-col items-center text-white">
        <h1 className="text-3xl font-bold mb-6">Service Requests</h1>

        {/* Filter */}
        <select
          className="mb-6 w-full max-w-md p-3 rounded-md bg-gray-800 bg-opacity-60 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={e => setFilter(e.target.value)}
        >
          <option value="">All Services</option>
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
            </select>

        {/* Requests */}
        <div className="flex flex-wrap gap-6 justify-center mt-10">
          {filteredRequests.length > 0 ? filteredRequests.map(r => (
            <div key={r.bookingid} className="w-100 p-6 bg-gray-900 bg-opacity-60 backdrop-blur-md rounded-xl ml-10 border border-gray-800 shadow-lg flex flex-col hover:shadow-2xl transition">
              <p><b>Date:</b> {r.date}</p>
              <p><b>Time Slot:</b> {r.time}</p>
              <p><b>Contact:</b> {r.phone}</p>
              <p><b>Service Type:</b> {r.service}</p>

              {/* Accept Button */}
              <button
    onClick={() => handleAccept(r.bookingid)}
    disabled={r.provider?.id === providerId || loadingId === r.bookingid}
    className={`mt-4 w-full py-2 rounded-md font-semibold transition ${
      r.provider?.id === providerId
        ? "bg-green-600 text-white cursor-default"
        : "bg-emerald-600 text-white hover:brightness-110 active:scale-95"
    }`}
  >
    {loadingId === r.bookingid ? "Accepting..." : r.provider?.id === providerId ? "Accepted" : "Accept"}
  </button>

            </div>
          )) : <p className="text-gray-400 text-center w-full">No requests found.</p>}
        </div>
      </div>
    );
  };