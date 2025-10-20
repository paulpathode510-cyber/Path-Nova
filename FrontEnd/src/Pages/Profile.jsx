  import axios from "axios";
  import React, { useEffect, useState } from "react";

  export const Profile = () => {

      const [user,setUser] = useState(null);
      const [orders,setOrders] =useState([]);

      const fetchserviceslist= async(userId) => {
      try {
          const response = await axios.get(`http://localhost:6498/api/user/${userId}/services`);
          setOrders(response.data);
      } catch (error) {
        alert("Error Fetching Services",error);
      }
    };

    useEffect(() => {
      //get user from local storage
      const currentUser = JSON.parse(localStorage.getItem("user"));
      if(currentUser) {
        setUser(currentUser);
        fetchserviceslist(currentUser.id);
      }
    },[])

    if (!user) return <p>Loading...</p>;

    return (
      <div className="min-h-screen flex justify-center items-start bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 py-12">
        <div className="w-full max-w-4xl bg-gray-900 bg-opacity-70 backdrop-blur-md p-8 rounded-xl shadow-xl border border-gray-800">

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-gray-400 font-semibold">Name:</p>
              <p className="text-white">{user.name}</p>
            </div>

            <div>
              <p className="text-gray-400 font-semibold">Email:</p>
              <p className="text-white">{user.email}</p>
            </div>

            <div>
              <p className="text-gray-400 font-semibold">Phone:</p>
              <p className="text-white">{user.phoneNumber}</p>
            </div>

            <div>
              <p className="text-gray-400 font-semibold">Address:</p>
              <p className="text-white">
                {user.address}
              </p>
            </div>

            {/* <div>
              <p className="text-gray-400 font-semibold">Date of Signup:</p>
              <p className="text-white">{user.signupDate}</p>
            </div> */}
          </div>

          {/* Previous Orders */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Previous Orders</h3>
            {orders && orders.length > 0 ? (
    <div className="grid grid-cols-1 gap-4">
      {orders.map((order, index) => (
        order ? ( // ✅ skip null items
          <div
            key={order.id ?? index} // ✅ fallback to index if id missing
            className="bg-gray-800 p-4 rounded-md flex justify-between items-center border border-gray-700"
          >
            <div>
              <p className="text-white font-semibold">{order.service}</p>
              <p className="text-gray-400 text-sm">Date: {order.date}</p>
            </div>
            <div>
              <p
                className={`text-sm font-semibold ${
                  order.bookingstats === "ACCEPTED"
                    ? "text-emerald-400"
                    : order.status === "PENDING"
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {order.bookingstats || "Unknown"} {/* fallback if status missing */}
              </p>
            </div>
          </div>
        ) : null
      ))}
    </div>
  ) : (
    <p className="text-gray-400">No orders found.</p>
  )}
          </div>
        </div>
      </div>
    );
  }
