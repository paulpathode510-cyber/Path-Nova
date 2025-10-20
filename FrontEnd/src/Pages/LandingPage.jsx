        import React from "react";
        import { FaUser, FaTools } from "react-icons/fa";
  import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

        const LandingPage = () => {
          return (
            <div className="bg-black text-white min-h-screen">
              {/* Hero Section */}
              <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-80 z-0" />

                {/* Decorative blur effects */}
                <div className="absolute top-0 left-0 w-80 h-80 bg-purple-700 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-700 opacity-20 rounded-full blur-2xl animate-pulse z-0" />

                <div className="z-10 max-w-3xl">
                  <h1
          className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 drop-shadow-xl 
                    text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-pink-500 to-purple-400 
                    font-space animate-fadeInUp"
        >
          Demand More. Get More. Right Now.
        </h1>

                  <p className="text-lg md:text-xl text-gray-300 mb-10">
                    Instantly connect with local professionals, book services, or request help — all in one place.
                  </p>

                  <div className="flex flex-col md:flex-row gap-10 justify-center items-center text-center mt-10">
      {/* User Section */}
      <div className="flex flex-col items-center space-y-2">
        <Link
          to="/user/login"
          className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 transition rounded-full px-8 py-4 font-semibold shadow-lg"
        >
          <FaUser size={20} />
          Login as User
        </Link>
        <Link
          to="/user/signup"
          className="text-sm text-indigo-400 hover:underline"
        >
          New here? Create an account
        </Link>
      </div>

      {/* Provider Section */}
      <div className="flex flex-col items-center space-y-2">
        <Link
          to="/provider/login"
          className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 transition rounded-full px-8 py-4 font-semibold shadow-lg"
        >
          <FaTools size={20} />
          Login as Provider
        </Link>
        <Link
          to="/provider/signup"
          className="text-sm text-purple-400 hover:underline"
        >
          New provider? Register now
        </Link>
      </div>
    </div>


                </div>
              </section>

              {/* Features Section */}
              <section className="py-20 px-6 relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-80 z-0" />
                <div className="absolute top-10 right-10 w-72 h-72 bg-indigo-600 opacity-10 rounded-full blur-2xl z-0" />

                <div className="relative z-10 max-w-6xl mx-auto text-center">
                  <h2 className="text-4xl font-bold mb-12 text-white">Why Choose Us?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                      {
                        title: "Fast & Reliable",
                        desc: "We connect you with the best service providers in real-time.",
                        icon: "⚡",
                      },
                      {
                        title: "Trusted Professionals",
                        desc: "We verify all providers to ensure top-quality, trustworthy service.",
                        icon: "✅",
                      },
                      {
                        title: "24/7 Availability",
                        desc: "Access professionals anytime — day or night.",
                        icon: "📞",
                      },
                    ].map((feature, idx) => (
                      <div
                        key={idx}
                        className="p-6 bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-700"
                      >
                        <div className="text-5xl mb-4">{feature.icon}</div>
                        <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                        <p className="text-gray-400">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Testimonials Section */}
              <section className="py-20 px-6 relative text-center overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-80 z-0" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 opacity-10 rounded-full blur-3xl z-0" />

                <div className="relative z-10 max-w-4xl mx-auto">
                  <h2 className="text-4xl font-bold mb-8">What Our Users Say</h2>
                  <p className="text-gray-500 italic text-lg">
                    “Coming soon: Real stories from real users!”
                  </p>
                </div>
              </section>

              <Footer />
            </div>
          );
        };
        export default LandingPage;
