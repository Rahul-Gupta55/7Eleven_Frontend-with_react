import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Food from './pages/Food';
import Drinks from './pages/Drinks';
import SignIn from './pages/SignIn';
import Login from './pages/Login';
import StoreInfo from './pages/StoreInfo';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/food" element={<Food />} />
          <Route path="/drinks" element={<Drinks />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/login" element={<Login />} />
          <Route path="/store" element={<StoreInfo />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

export default App;
