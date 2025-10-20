// components/HowItWorks.jsx
const HowItWorks = () => {
  return (
    <section className="py-20 bg-transparent text-white text-center">
      <h2 className="text-4xl font-bold mb-12">How It Works</h2>
      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto">
        <div>
          <h3 className="text-xl font-semibold mb-2">1. Choose a Service</h3>
          <p className="text-gray-400">Browse a variety of trusted professionals.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">2. Book Instantly</h3>
          <p className="text-gray-400">Select date & time and confirm with one click.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">3. Get It Done</h3>
          <p className="text-gray-400">Professional arrives and completes the task efficiently.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">4. Rate & Relax</h3>
          <p className="text-gray-400">Leave a review and enjoy your free time.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
