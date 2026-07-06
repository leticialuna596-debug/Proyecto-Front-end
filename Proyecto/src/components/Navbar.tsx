import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import LanguageSelector from "./LanguageSelector";
import { 
  Menu, 
  X, 
  Leaf, 
  Settings as SettingsIcon,
  Sun,
  Flame,
  Waves
} from "lucide-react";

export const Navbar: React.FC = () => {
  const { t, theme, setTheme } = useApp();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", label: t("nav.home") },
    { path: "/about", label: t("nav.about") },
    { path: "/services", label: t("nav.services") },
    { path: "/gallery", label: t("nav.gallery") },
    { path: "/location", label: t("nav.map") },
    { path: "/proposals", label: t("nav.form") },
    { path: "/weather", label: t("nav.api") },
    { path: "/calculator", label: t("nav.extra") },
    { path: "/contact", label: t("nav.contact") },
    { path: "/settings", label: t("nav.settings") },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const activeThemeIcon = () => {
    switch (theme) {
      case "ocean": return <Waves className="w-4 h-4" />;
      case "solar": return <Flame className="w-4 h-4" />;
      default: return <Sun className="w-4 h-4" />;
    }
  };

  return (
    <nav 
      className="sticky top-0 z-50 theme-card-bg border-b theme-border-color theme-transition shadow-sm backdrop-blur-md bg-opacity-95"
      id="main-navigation-bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Brand Section */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center gap-2 group" 
              id="brand-logo-link"
            >
              <div className="w-9 h-9 rounded-xl theme-primary-bg flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-bold tracking-tight text-lg sm:text-xl theme-text-color font-sans-custom">
                EcoSphere
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center space-x-1" id="desktop-links">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  id={`nav-link-${link.path.replace("/", "home")}`}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "theme-primary-bg-light theme-primary-color font-semibold"
                      : "theme-text-muted-color hover:theme-primary-bg-light hover:theme-primary-color"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Quick Customization Controls */}
          <div className="hidden xl:flex items-center space-x-4" id="desktop-quick-controls">
            <LanguageSelector />
            
            {/* Quick theme switcher */}
            <div className="flex items-center border theme-border-color rounded-lg p-1 bg-opacity-40 bg-zinc-50 dark:bg-zinc-900/50" id="quick-theme-presets">
              <button
                id="btn-theme-emerald"
                onClick={() => setTheme("emerald")}
                title={t("settings.theme.emerald")}
                className={`p-1.5 rounded-md transition-all cursor-pointer ${
                  theme === "emerald"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "theme-text-muted-color hover:theme-primary-bg-light hover:theme-primary-color"
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                id="btn-theme-ocean"
                onClick={() => setTheme("ocean")}
                title={t("settings.theme.ocean")}
                className={`p-1.5 rounded-md transition-all cursor-pointer ${
                  theme === "ocean"
                    ? "bg-sky-600 text-white shadow-sm"
                    : "theme-text-muted-color hover:theme-primary-bg-light hover:theme-primary-color"
                }`}
              >
                <Waves className="w-3.5 h-3.5" />
              </button>
              <button
                id="btn-theme-solar"
                onClick={() => setTheme("solar")}
                title={t("settings.theme.solar")}
                className={`p-1.5 rounded-md transition-all cursor-pointer ${
                  theme === "solar"
                    ? "bg-amber-700 text-white shadow-sm"
                    : "theme-text-muted-color hover:theme-primary-bg-light hover:theme-primary-color"
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Mobile Hamburguer Button */}
          <div className="flex items-center xl:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg theme-text-muted-color hover:theme-primary-bg-light hover:theme-primary-color outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="xl:hidden border-t theme-border-color theme-card-bg px-4 pt-2 pb-6 space-y-2 shadow-inner"
          id="mobile-nav-drawer"
        >
          <div className="grid grid-cols-2 gap-2 py-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={handleLinkClick}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium text-center block ${
                    isActive
                      ? "theme-primary-bg-light theme-primary-color font-semibold border-l-4 theme-primary-border"
                      : "theme-text-muted-color hover:theme-primary-bg-light hover:theme-primary-color"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Quick Mobile Selectors */}
          <div className="border-t theme-border-color pt-4 mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider theme-text-muted-color">Language:</span>
              <LanguageSelector />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider theme-text-muted-color">Theme:</span>
              <div className="flex items-center border theme-border-color rounded-lg p-1 bg-opacity-40 bg-zinc-50 dark:bg-zinc-900/50" id="mobile-theme-switch">
                <button
                  id="mobile-theme-emerald"
                  onClick={() => setTheme("emerald")}
                  className={`px-3 py-1 text-xs rounded-md font-semibold transition-all cursor-pointer ${
                    theme === "emerald" ? "bg-indigo-600 text-white shadow-sm" : "theme-text-muted-color"
                  }`}
                >
                  {t("settings.theme.emerald").split("(")[0].trim()}
                </button>
                <button
                  id="mobile-theme-ocean"
                  onClick={() => setTheme("ocean")}
                  className={`px-3 py-1 text-xs rounded-md font-semibold transition-all cursor-pointer ${
                    theme === "ocean" ? "bg-sky-600 text-white shadow-sm" : "theme-text-muted-color"
                  }`}
                >
                  {t("settings.theme.ocean").split("(")[0].trim()}
                </button>
                <button
                  id="mobile-theme-solar"
                  onClick={() => setTheme("solar")}
                  className={`px-3 py-1 text-xs rounded-md font-semibold transition-all cursor-pointer ${
                    theme === "solar" ? "bg-amber-700 text-white shadow-sm" : "theme-text-muted-color"
                  }`}
                >
                  {t("settings.theme.solar").split("(")[0].trim()}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
