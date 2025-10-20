import { Route, Routes } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import ProviderLogin from './Pages/ProviderLogin';
import UserLogin from './Pages/UserLogin';
import { Home } from './Pages/Home';
import BackgroundBubbles from './Components/BackgroundBubbles';
import { Profile } from './Pages/Profile';
import { Services } from './Pages/Services';
import Layout from './Components/Layout';
import ScrollToTop from './Components/ScrollToTop';
import UserSignup from './Pages/UserSignup';
import ProviderSignup from './Pages/ProviderSignup';
import BookNowService from './Pages/BookNowService';
import { ProvidersHome } from './Pages/ProviderHome';

function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      
      {/* 🧭 Scroll to top on route change */}
      <ScrollToTop />

      {/* 🌐 Main Routes */}
      <div className="relative z-10">
        <Routes>
          {/* Routes without navbar/footer */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/provider/login" element={<ProviderLogin />} />
          <Route path='/user/signup' element={<UserSignup />} />
          <Route path='/provider/signup' element={<ProviderSignup />} />
          <Route path='/provider/home' element={<ProvidersHome/>} />

          {/* Routes with layout (navbar + footer) */}
          <Route element={<Layout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/book-now-service" element={<BookNowService/>} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
