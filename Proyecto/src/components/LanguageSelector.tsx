import React from "react";
import { useApp } from "../context/AppContext";
import { Globe } from "lucide-react";

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useApp();

  return (
    <div className="flex items-center gap-2 theme-transition" id="lang-selector-container">
      <Globe className="w-4 h-4 theme-primary-color" id="globe-icon" />
      <select
        id="language-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value as "es" | "en")}
        className="text-xs font-medium bg-transparent border theme-border-color theme-text-color rounded px-2 py-1 outline-none cursor-pointer focus:border-[var(--theme-primary)]"
      >
        <option value="es" className="theme-card-bg theme-text-color">Español</option>
        <option value="en" className="theme-card-bg theme-text-color">English</option>
      </select>
    </div>
  );
};

export default LanguageSelector;
