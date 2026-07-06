import React from "react";
import { useApp, ThemeColor } from "../context/AppContext";
import { Check, Sun, Waves, Flame } from "lucide-react";

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme, t } = useApp();

  const themeOptions: { id: ThemeColor; nameKey: string; primaryClass: string; bgClass: string; icon: React.ReactNode }[] = [
    {
      id: "emerald",
      nameKey: "settings.theme.emerald",
      primaryClass: "bg-indigo-600",
      bgClass: "bg-indigo-50 dark:bg-indigo-950/20",
      icon: <Sun className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
    },
    {
      id: "ocean",
      nameKey: "settings.theme.ocean",
      primaryClass: "bg-sky-600",
      bgClass: "bg-sky-50 dark:bg-sky-950/20",
      icon: <Waves className="w-4 h-4 text-sky-600 dark:text-sky-400" />
    },
    {
      id: "solar",
      nameKey: "settings.theme.solar",
      primaryClass: "bg-amber-700",
      bgClass: "bg-amber-50 dark:bg-amber-950/20",
      icon: <Flame className="w-4 h-4 text-amber-700 dark:text-amber-400" />
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="theme-selector-grid">
      {themeOptions.map((opt) => {
        const isSelected = theme === opt.id;
        return (
          <button
            key={opt.id}
            id={`theme-opt-btn-${opt.id}`}
            onClick={() => setTheme(opt.id)}
            className={`flex items-center gap-3 p-4 rounded-2xl border text-left theme-transition cursor-pointer ${
              isSelected
                ? "border-[var(--theme-primary)] theme-primary-bg-light shadow-sm"
                : "theme-card-bg border-[var(--theme-border)] hover:border-[var(--theme-primary)]"
            }`}
          >
            {/* Circle Preview Swatches */}
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center relative ${opt.bgClass}`}>
              {opt.icon}
              {isSelected && (
                <div className={`absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full flex items-center justify-center text-white ${opt.primaryClass} border border-white`}>
                  <Check className="w-2.5 h-2.5" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <p className="text-sm font-bold theme-text-color">
                {t(opt.nameKey).split("(")[0].trim()}
              </p>
              <p className="text-[10px] theme-text-muted-color">
                {t(opt.nameKey).includes("(") ? "(" + t(opt.nameKey).split("(")[1] : ""}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default ThemeSelector;
