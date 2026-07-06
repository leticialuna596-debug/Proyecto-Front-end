import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import StatsCounter from "../components/StatsCounter";
import { Leaf, Sun, Wind, ShieldAlert, Cpu } from "lucide-react";

export const Home: React.FC = () => {
  const { t, theme } = useApp();

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="home-page-root">
      
      {/* 1. Hero Title Presentation */}
      <div className="text-center max-w-3xl mx-auto space-y-6 py-8" id="home-hero-section">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border theme-border-color theme-card-bg text-xs font-semibold theme-text-color shadow-sm">
          <Leaf className="w-4 h-4 text-emerald-500 fill-emerald-500/10 animate-pulse" />
          <span>EcoSphere Global Solutions Portal</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight theme-text-color font-sans-custom leading-tight">
          {t("home.hero.title")}
        </h1>
        
        <p className="text-base sm:text-lg theme-text-muted-color leading-relaxed font-medium">
          {t("home.hero.subtitle")}
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link 
            to="/services" 
            className="eco-button-primary text-sm shadow-md"
            id="hero-services-cta"
          >
            {t("home.cta.primary")}
          </Link>
          <Link 
            to="/settings" 
            className="eco-button-secondary text-sm border theme-border-color shadow-sm"
            id="hero-settings-cta"
          >
            {t("home.cta.secondary")}
          </Link>
        </div>
      </div>

      {/* 2. Interactive Counting Metrics Grid */}
      <div className="space-y-4" id="home-stats-section">
        <h2 className="text-xs font-black uppercase tracking-widest text-center theme-primary-color font-sans-custom">
          {t("home.section.title")}
        </h2>
        <StatsCounter />
      </div>

      {/* 3. Core Platforms Feature Showcase */}
      <div className="space-y-6" id="home-platforms-grid">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight theme-text-color font-sans-custom">
            {t("home.card.title1").split(" ")[0]} & {t("home.card.title2").split(" ")[0]}
          </h2>
          <p className="text-xs theme-text-muted-color">
            {t("home.section.desc")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="eco-card space-y-4" id="home-feature-card-1">
            <div className="w-10 h-10 rounded-xl theme-primary-bg-light flex items-center justify-center theme-primary-color">
              <Sun className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold theme-text-color font-sans-custom">
              {t("home.card.title1")}
            </h3>
            <p className="text-xs theme-text-muted-color leading-relaxed">
              {t("home.card.desc1")}
            </p>
          </div>

          {/* Card 2 */}
          <div className="eco-card space-y-4" id="home-feature-card-2">
            <div className="w-10 h-10 rounded-xl theme-primary-bg-light flex items-center justify-center theme-primary-color">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold theme-text-color font-sans-custom">
              {t("home.card.title2")}
            </h3>
            <p className="text-xs theme-text-muted-color leading-relaxed">
              {t("home.card.desc2")}
            </p>
          </div>

          {/* Card 3 */}
          <div className="eco-card space-y-4" id="home-feature-card-3">
            <div className="w-10 h-10 rounded-xl theme-primary-bg-light flex items-center justify-center theme-primary-color">
              <Wind className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold theme-text-color font-sans-custom">
              {t("home.card.title3")}
            </h3>
            <p className="text-xs theme-text-muted-color leading-relaxed">
              {t("home.card.desc3")}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
