import { useNavigate } from 'react-router-dom';

const BookNow = () => {
  const navigate = useNavigate();

  return (
    <section className="text-center py-16 bg-transparent text-white">
      <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
      <p className="mb-6">Trusted services are just a click away.</p>
      <button
        onClick={() => navigate('/book-now-service')}
        className="bg-white text-indigo-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
      >
        Book a Service Now
      </button>
    </section>
  );
};

export default BookNow;
