import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import ParticleBackground from './components/layout/ParticleBackground.jsx'; // (1) new import
import Home from './pages/Home.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import NotFound from './pages/NotFound.jsx';
import ScrollProgress from './components/layout/ScrollProgress.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView(); // CSS scroll-behavior handles smoothing (disabled for reduced motion)
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2">Skip to content</a>
      <ParticleBackground /> {/* (2) new component */}
      <ScrollProgress />
      <ScrollManager />
      <Navbar />
      <main id="main" key={pathname} className="page-enter relative z-10"> {/* (3) added relative z-10 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}