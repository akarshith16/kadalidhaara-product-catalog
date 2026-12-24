import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import BulkOrders from './pages/BulkOrders';
import About from './pages/About';
import Contact from './pages/Contact';
import { InquiryProvider } from './context/InquiryContext';
import InquiryDrawer from './components/InquiryDrawer';
import ProductQuickView from './components/ProductQuickView';
import LineSheetModal from './components/LineSheetModal';
import { ScrollProgressBar } from './components/ScrollEffects';
import ThreeScene from './components/ThreeScene';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <InquiryProvider>
      <Router>
        <ScrollToTop />
        <ScrollProgressBar />
        <ThreeScene />
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Catalog />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/bulk-orders" element={<BulkOrders />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />

          <InquiryDrawer />
          <ProductQuickView />
          <LineSheetModal />
        </div>
      </Router>
    </InquiryProvider>
  );
}

export default App;
