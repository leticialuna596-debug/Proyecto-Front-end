import React from "react";
import { useApp } from "../context/AppContext";
import { Leaf, Github, Globe, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  const { t } = useApp();

  return (
    <footer 
      className="theme-card-bg border-t theme-border-color theme-transition py-12 mt-auto"
      id="main-app-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b theme-border-color">
          {}
          <div className="space-y-4" id="footer-col-brand">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg theme-primary-bg flex items-center justify-center text-white">
                <Leaf className="w-4.5 h-4.5" />
              </div>
              <span className="font-bold tracking-tight text-lg theme-text-color font-sans-custom">
                EcoSphere
              </span>
            </div>
            <p className="text-sm theme-text-muted-color leading-relaxed max-w-xs">
              {t("footer.desc")}
            </p>
          </div>

          {}
          <div className="space-y-4" id="footer-col-links">
            <h4 className="text-sm font-semibold uppercase tracking-wider theme-text-color font-sans-custom">
              {t("nav.services")} & R&D
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/services" className="text-xs theme-text-muted-color hover:theme-primary-color transition-colors">
                {t("nav.services")}
              </Link>
              <Link to="/gallery" className="text-xs theme-text-muted-color hover:theme-primary-color transition-colors">
                {t("nav.gallery")}
              </Link>
              <Link to="/location" className="text-xs theme-text-muted-color hover:theme-primary-color transition-colors">
                {t("nav.map")}
              </Link>
              <Link to="/proposals" className="text-xs theme-text-muted-color hover:theme-primary-color transition-colors">
                {t("nav.form")}
              </Link>
              <Link to="/weather" className="text-xs theme-text-muted-color hover:theme-primary-color transition-colors">
                {t("nav.api")}
              </Link>
              <Link to="/calculator" className="text-xs theme-text-muted-color hover:theme-primary-color transition-colors">
                {t("nav.extra")}
              </Link>
            </div>
          </div>

          {}
          <div className="space-y-4" id="footer-col-academic">
            <h4 className="text-sm font-semibold uppercase tracking-wider theme-text-color font-sans-custom">
              Proyecto INF460
            </h4>
            <p className="text-xs theme-text-muted-color leading-relaxed">
              Desarrollado en React, TypeScript y Tailwind CSS como parte del plan académico de Ingeniería Informatica.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a 
                href="https://github.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="p-1.5 rounded-md border theme-border-color theme-text-muted-color hover:theme-primary-color hover:theme-primary-bg-light transition-all"
                id="footer-github-link"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="p-1.5 rounded-md border theme-border-color theme-text-muted-color hover:theme-primary-color hover:theme-primary-bg-light transition-all"
                id="footer-global-link"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs theme-text-muted-color text-center sm:text-left">
            © {new Date().getFullYear()} EcoSphere Solutions. {t("footer.rights")}
          </p>
          <p className="text-xs theme-text-muted-color flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> in Bolivia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
