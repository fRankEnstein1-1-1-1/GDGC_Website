import { ThemeProvider } from "@/components/theme-provider";
import {
  HashRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
// import AboutPage from '@/pages/About'
import EventsPage from "@/pages/Events";
import TeamPage from "@/pages/Team";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import Bubbles from "@/components/Bubbles";
import WhatWeDo from "@/components/WhatWeDo";
import SkillUps from "@/components/SkillUps";
import AboutUs from "@/components/AboutUs";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Bubbles />
      <Router>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <main className="min-h-screen bg-white dark:bg-gray-900 bg-opacity-30 dark:bg-opacity-10 backdrop-blur-sm relative overflow-hidden">
                  <Hero />
                  <AboutUs />
                  <WhatWeDo />
                  <SkillUps />
                  <ContactUs />
                  <Footer />
                </main>
              </>
            }
          />
          {/* <Route path="/about" element={<AboutPage />} /> */}
          <Route path="/events" element={<EventsPage />} />
          <Route path="/team" element={<TeamPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
