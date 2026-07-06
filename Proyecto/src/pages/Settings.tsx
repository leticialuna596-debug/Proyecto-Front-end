import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import ThemeSelector from "../components/ThemeSelector";
import TypographySelector from "../components/TypographySelector";
import { Settings as SettingsIcon, Globe } from "lucide-react";

export const Settings: React.FC = () => {
  const { t, language, setLanguage } = useApp();

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="settings-page-root">
      
      {/* Page Banner */}
      <Banner 
        title={t("settings.title")} 
        subtitle={t("settings.subtitle")}
        icon={<SettingsIcon className="w-8 h-8 text-white animate-spin-slow" />}
      />

      <div className="grid grid-cols-1 gap-8" id="settings-layouts">
        
        {/* 1. Language switcher section */}
        <div className="eco-card space-y-6" id="settings-lang-section">
          <h3 className="text-lg font-bold theme-text-color flex items-center gap-2 font-sans-custom">
            <Globe className="w-5 h-5 theme-primary-color" />
            {t("settings.section.lang")}
          </h3>

          <div className="flex gap-3" id="settings-language-buttons">
            <button
              id="settings-lang-btn-es"
              onClick={() => setLanguage("es")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                language === "es"
                  ? "theme-primary-bg text-white border-transparent"
                  : "theme-card-bg theme-text-color border theme-border-color hover:theme-primary-bg-light hover:theme-primary-color"
              }`}
            >
              Español (Chile)
            </button>
            <button
              id="settings-lang-btn-en"
              onClick={() => setLanguage("en")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                language === "en"
                  ? "theme-primary-bg text-white border-transparent"
                  : "theme-card-bg theme-text-color border theme-border-color hover:theme-primary-bg-light hover:theme-primary-color"
              }`}
            >
              English (Global)
            </button>
          </div>
        </div>

        {/* 2. Color swatches theme section */}
        <div className="eco-card space-y-6" id="settings-theme-section">
          <h3 className="text-lg font-bold theme-text-color flex items-center gap-2 font-sans-custom">
            <SettingsIcon className="w-5 h-5 theme-primary-color" />
            {t("settings.section.theme")}
          </h3>
          <ThemeSelector />
        </div>

        {/* 3. Typography options font family & sizes section */}
        <div className="eco-card space-y-6" id="settings-typography-section">
          <TypographySelector />
        </div>

      </div>

    </div>
  );
};

export default Settings;
