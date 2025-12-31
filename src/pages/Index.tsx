import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import LandingPreview from "@/components/LandingPreview";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [heroVisible, setHeroVisible] = useState(false);
  const [showLanding, setShowLanding] = useState(true);

  const handleLogoClick = () => {
    if (showLanding) {
      // First time: hide landing, show hero
      setShowLanding(false);
      setTimeout(() => setHeroVisible(true), 100);
    } else {
      // Toggle hero visibility
      if (heroVisible) {
        setHeroVisible(false);
        setTimeout(() => setShowLanding(true), 100);
      } else {
        setHeroVisible(true);
      }
    }
  };

  // Prevent body scroll when landing is visible
  useEffect(() => {
    if (showLanding) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showLanding]);

  return (
    <div className="min-h-screen bg-background">
      {/* SEO Meta Tags */}
      <title>VAULTFORM Architecture | Luxury Architectural Design</title>
      <meta
        name="description"
        content="VAULTFORM creates extraordinary architectural masterpieces. We specialize in luxury residential design, interior architecture, and bespoke consulting services."
      />

      {/* Landing Preview - Initial state */}
      <LandingPreview isVisible={showLanding} onLogoClick={handleLogoClick} />

      {/* Main Content */}
      {!showLanding && (
        <>
          <Navigation onLogoClick={handleLogoClick} heroVisible={heroVisible} />
          <main>
            <HeroSection isVisible={heroVisible} />
            <AboutSection />
            <ProjectsSection />
            <ServicesSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default Index;
