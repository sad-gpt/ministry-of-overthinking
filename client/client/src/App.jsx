import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Departments from './components/Departments';
import Stats from './components/Stats';
import OverthinkoMeter from './components/OverthinkoMeter';
import ThoughtGenerator from './components/ThoughtGenerator';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppInner() {
  // Set document title
  useEffect(() => {
    document.title = 'Ministry of Overthinking | Official Website';
  }, []);

  return (
    <div className="bg-theme text-theme transition-colors duration-500 min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Departments />
        <Stats />
        <OverthinkoMeter />
        <ThoughtGenerator />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
