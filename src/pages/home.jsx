import  Themetoggle from "../components/Themetoggle";
import StarBackground from "../components/StarBackground";
import Navbar from "../components/Navbar";
import HeroSection from   "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";

import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import toaster from "../components/ui/toaster";
import Footer from "../components/Footer";



export const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">

      {/* Theme toggle */}
      <Themetoggle />

      {/* Background effects */}
      <StarBackground />

      {/* Navbar */}
      <Navbar/>
      {/* Main components */}
      <main>
        <HeroSection/>
        <AboutSection/>
        <SkillsSection/>
        <ProjectsSection/>
        
        <ContactSection/>
      </main>
      
      
      
      {/* Footer */}
      <Footer/>
    </div>
  );
};
