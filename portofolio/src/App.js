import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Sync with LoadingScreen duration (3.5 seconds)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <LoadingScreen />}
      <div id="main-page" className={loading ? '' : 'visible'} style={{ opacity: loading ? 0 : 1 }}>
        <Header />
        <Home />
        <About />
        <Projects />
        <Services />
        <Contact />
        <Footer />
        <BackToTop />
      </div>
    </>
  );
}

export default App;

