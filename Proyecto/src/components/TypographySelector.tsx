import React from "react";
import { useApp, FontType, FontSize } from "../context/AppContext";
import { Type, AlignLeft, Sparkles } from "lucide-react";

export const TypographySelector: React.FC = () => {
  const { font, setFont, size, setSize, t, language } = useApp();

  const fontFamilies: { id: FontType; label: string; previewClass: string }[] = [
    { id: "sans", label: "Inter (Sans-Serif)", previewClass: "font-sans-custom" },
    { id: "serif", label: "Georgia (Serif)", previewClass: "font-serif-custom" },
    { id: "mono", label: "JetBrains Mono (Monospace)", previewClass: "font-mono-custom" }
  ];

  const fontSizes: { id: FontSize; labelKey: string; scale: string }[] = [
    { id: "sm", labelKey: "settings.size.sm", scale: "text-xs" },
    { id: "md", labelKey: "settings.size.md", scale: "text-sm" },
    { id: "lg", labelKey: "settings.size.lg", scale: "text-base" },
    { id: "xl", labelKey: "settings.size.xl", scale: "text-lg" },
    { id: "xxl", labelKey: "settings.size.xxl", scale: "text-xl" }
  ];

  return (
    <div className="space-y-8" id="typography-selector-container">
      {/* 1. Font Family Options */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider theme-text-muted-color flex items-center gap-1.5 font-sans-custom">
          <Type className="w-4 h-4 theme-primary-color" />
          {t("settings.section.font")}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {fontFamilies.map((f) => (
            <button
              key={f.id}
              id={`font-opt-${f.id}`}
              onClick={() => setFont(f.id)}
              className={`p-4 rounded-xl border text-left theme-transition cursor-pointer ${
                font === f.id
                  ? "border-[var(--theme-primary)] theme-primary-bg-light font-semibold"
                  : "theme-card-bg border-[var(--theme-border)] hover:border-[var(--theme-primary)]"
              }`}
            >
              <p className="text-sm theme-text-color">{f.label}</p>
              <p className={`text-xs mt-1 text-slate-500 truncate ${f.previewClass}`}>
                {language === "es" ? "Ingeniería limpia" : "Clean engineering"}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Font Size Scale Options */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider theme-text-muted-color flex items-center gap-1.5 font-sans-custom">
          <AlignLeft className="w-4 h-4 theme-primary-color" />
          {t("settings.section.size")}
        </h4>
        <div className="flex flex-wrap gap-2">
          {fontSizes.map((sz) => (
            <button
              key={sz.id}
              id={`size-opt-${sz.id}`}
              onClick={() => setSize(sz.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border theme-transition cursor-pointer ${
                size === sz.id
                  ? "theme-primary-bg text-white border-transparent"
                  : "theme-card-bg theme-text-color border-[var(--theme-border)] hover:border-[var(--theme-primary)]"
              }`}
            >
              {t(sz.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Typography Preview Box */}
      <div className="theme-card-bg border theme-border-color rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          {language === "es" ? "Vista Previa de Estilo" : "Style Preview"}
        </div>
        
        <div className="space-y-3">
          <h3 className="font-extrabold theme-text-color font-sans-custom">
            EcoSphere Solutions
          </h3>
          <p className="theme-text-muted-color leading-relaxed">
            {language === "es"
              ? "Este párrafo de ejemplo muestra de qué manera cambian dinámicamente las dimensiones, el interlineado y el tipo de letra en toda la página web según las configuraciones que selecciones."
              : "This sample paragraph demonstrates how the dimensions, leading line-height, and font-family selections instantly apply and scale across the entire web application."
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default TypographySelector;
