import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import GalleryPage from "./pages/GalleryPage";
import MapPage from "./pages/MapPage";
import FormPage from "./pages/FormPage";
import APIPage from "./pages/APIPage";
import Settings from "./pages/Settings";
import ExtraPage from "./pages/ExtraPage";


const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, font, size } = useApp();


  React.useEffect(() => {
    const root = document.documentElement;
    
   
    root.classList.remove("theme-emerald", "theme-ocean", "theme-solar");
    
    
    root.classList.add(getThemeClass());
    
   
    root.classList.remove("dark");
  }, [theme]);

 
  const getFontClass = () => {
    switch (font) {
      case "serif": return "font-serif-custom";
      case "mono": return "font-mono-custom";
      default: return "font-sans-custom";
    }
  };


  const getSizeClass = () => {
    switch (size) {
      case "sm": return "size-sm";
      case "md": return "size-md";
      case "xl": return "size-xl";
      case "xxl": return "size-xxl";
      default: return "size-lg";
    }
  };

 
  const getThemeClass = () => {
    switch (theme) {
      case "ocean": return "theme-ocean";
      case "solar": return "theme-solar";
      default: return "theme-emerald";
    }
  };

  return (
    <div 
      className={`min-h-screen theme-bg-color theme-text-color theme-transition flex flex-col ${getThemeClass()} ${getFontClass()} ${getSizeClass()}`}
      id="app-root-shell"
    >
      <Navbar />
      
      <main className="flex-grow py-6" id="main-content-area">
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/location" element={<MapPage />} />
            <Route path="/proposals" element={<FormPage />} />
            <Route path="/weather" element={<APIPage />} />
            <Route path="/calculator" element={<ExtraPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/settings" element={<Settings />} />
            
            {}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </AppProvider>
  );
}
