import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import MobileStickyActions from './components/MobileStickyActions'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import LeadModal from './components/LeadModal'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Industries from './pages/Industries'
import Projects from './pages/Projects'
import Blogs from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'
import Contact from './pages/Contact'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import Resources from './pages/Resources'
import PageWrapper from './components/PageWrapper'

// ScrollToTop helper on route changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Reset scroll with Lenis or normal fallback
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function AnimatedRoutes({ 
  openBrochureModal 
}: { 
  openBrochureModal: (brochure: string, product: string) => void 
}) {
  const location = useLocation();
  
  // Suppress normal navbar/footer on admin pages
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdminRoute && <Navbar />}
      {!isAdminRoute && <MobileStickyActions />}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home openBrochureModal={openBrochureModal} /></PageWrapper>} />
            <Route path="/about-us" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/products" element={<PageWrapper><Products openBrochureModal={openBrochureModal} /></PageWrapper>} />
            <Route path="/products/:productId" element={<PageWrapper><ProductDetail openBrochureModal={openBrochureModal} /></PageWrapper>} />
            <Route path="/industries" element={<PageWrapper><Industries openBrochureModal={openBrochureModal} /></PageWrapper>} />
            <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
            <Route path="/resources" element={<PageWrapper><Resources openBrochureModal={openBrochureModal} /></PageWrapper>} />
            <Route path="/blogs" element={<PageWrapper><Blogs /></PageWrapper>} />
            <Route path="/blogs/:slug" element={<PageWrapper><BlogDetail /></PageWrapper>} />
            <Route path="/contact-us" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </AnimatePresence>
      </main>
      
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [brochureFile, setBrochureFile] = useState('general-brochure.pdf');
  const [productCategory, setProductCategory] = useState('General inquiry');

  const openBrochureModal = (brochure: string, product: string) => {
    setBrochureFile(brochure);
    setProductCategory(product);
    setModalOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <AnimatedRoutes openBrochureModal={openBrochureModal} />
      
      <LoadingScreen />
      
      <LeadModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        brochureId={brochureFile}
        defaultProduct={productCategory}
      />
    </Router>
  );
}
