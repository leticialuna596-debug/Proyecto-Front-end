import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Trees, ShowerHead, Car, UtensilsCrossed, RefreshCw, Sparkles, HelpCircle } from "lucide-react";

export const CarbonCalculator: React.FC = () => {
  const { t, language } = useApp();

 
  const [showerMin, setShowerMin] = useState<number>(8);
  const [transportMode, setTransportMode] = useState<"car" | "electric" | "public" | "active">("car");
  const [dietMode, setDietMode] = useState<"high" | "mid" | "low">("mid");
  const [recycle, setRecycle] = useState<boolean>(false);

  
  const [co2Emission, setCo2Emission] = useState<number | null>(null);
  const [treesRequired, setTreesRequired] = useState<number | null>(null);

  const calculateFootprint = () => {
    
    const showerCO2 = showerMin * 365 * 0.15;

    
    let transportCO2 = 0;
    if (transportMode === "car") transportCO2 = 2160; // 0.18 kg/km
    else if (transportMode === "electric") transportCO2 = 600; // 0.05 kg/km
    else if (transportMode === "public") transportCO2 = 360; // 0.03 kg/km
    else transportCO2 = 0; 

    
    let dietCO2 = 1200;
    if (dietMode === "high") dietCO2 = 2100;
    else if (dietMode === "low") dietCO2 = 600;

    
    const recyclingCredit = recycle ? 250 : 0;

    const totalCO2Kg = Math.max(200, showerCO2 + transportCO2 + dietCO2 - recyclingCredit);
    const tons = Number((totalCO2Kg / 1000).toFixed(2));
    
    
    const trees = Math.ceil(totalCO2Kg / 22);

    setCo2Emission(tons);
    setTreesRequired(trees);
  };

  const getAdviceText = () => {
    if (!co2Emission) return "";
    if (co2Emission < 1.5) {
      return language === "es" 
        ? "¡Excelente! Tu huella está muy por debajo del promedio. Sigues un estilo de vida consciente y respetuoso con la biósfera."
        : "Excellent! Your footprint is well below average. You are leading a conscious and nature-respectful lifestyle.";
    } else if (co2Emission < 3.5) {
      return language === "es"
        ? "Buen trabajo, pero hay margen de mejora. Intentar reducir duchas o sumar un día vegetariano a la semana reducirá notablemente tus métricas."
        : "Good job, but there's room for improvement. Reducing shower times or adding one vegetarian day per week will greatly lower your scores.";
    } else {
      return language === "es"
        ? "Tu huella es elevada. Te recomendamos priorizar el transporte público o activo y adoptar hábitos de reciclaje rígidos para disminuir tu impacto."
        : "Your footprint is high. We recommend prioritizing public transit or active cycling and adopting strict recycling habits to lower your impact.";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="calculator-root">
      
      {}
      <div className="lg:col-span-7 space-y-6" id="calculator-inputs">
        <div className="eco-card space-y-6">
          <h3 className="text-lg font-bold theme-text-color flex items-center gap-2 font-sans-custom">
            <HelpCircle className="w-5 h-5 theme-primary-color" />
            {language === "es" ? "Hábitos de Consumo Diario" : "Daily Consumption Habits"}
          </h3>

          {/* Q1 Shower */}
          <div className="space-y-2">
            <label className="text-xs font-bold theme-text-muted-color uppercase flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <ShowerHead className="w-4 h-4 theme-primary-color" />
                {t("extra.q1")}
              </span>
              <span className="font-mono text-sm theme-primary-color">{showerMin} min</span>
            </label>
            <input
              type="range"
              min="2"
              max="30"
              value={showerMin}
              onChange={(e) => setShowerMin(Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[var(--theme-primary)]"
            />
          </div>

          {}
          <div className="space-y-3">
            <label className="text-xs font-bold theme-text-muted-color uppercase flex items-center gap-1.5">
              <Car className="w-4 h-4 theme-primary-color" />
              {t("extra.q2")}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {(["car", "electric", "public", "active"] as const).map((mode) => (
                <button
                  key={mode}
                  id={`calc-mode-btn-${mode}`}
                  onClick={() => setTransportMode(mode)}
                  className={`p-3 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                    transportMode === mode
                      ? "border-[var(--theme-primary)] theme-primary-bg-light text-[var(--theme-primary)]"
                      : "theme-card-bg border-[var(--theme-border)] hover:border-[var(--theme-primary)]"
                  }`}
                >
                  {t(`extra.q2.${mode}`)}
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="space-y-3">
            <label className="text-xs font-bold theme-text-muted-color uppercase flex items-center gap-1.5">
              <UtensilsCrossed className="w-4 h-4 theme-primary-color" />
              {t("extra.q3")}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {(["high", "mid", "low"] as const).map((mode) => (
                <button
                  key={mode}
                  id={`calc-diet-btn-${mode}`}
                  onClick={() => setDietMode(mode)}
                  className={`p-3 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                    dietMode === mode
                      ? "border-[var(--theme-primary)] theme-primary-bg-light text-[var(--theme-primary)]"
                      : "theme-card-bg border-[var(--theme-border)] hover:border-[var(--theme-primary)]"
                  }`}
                >
                  {t(`extra.q3.${mode}`)}
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="flex items-center justify-between border-t theme-border-color pt-4">
            <span className="text-xs font-bold theme-text-muted-color uppercase flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 theme-primary-color" />
              {t("extra.q4")}
            </span>
            <button
              id="calc-recycle-toggle"
              onClick={() => setRecycle(!recycle)}
              className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                recycle
                  ? "theme-primary-bg text-white border-transparent"
                  : "theme-card-bg theme-text-color border-[var(--theme-border)]"
              }`}
            >
              {recycle ? t("extra.q4.yes") : t("extra.q4.no")}
            </button>
          </div>

          <button
            id="calc-submit-btn"
            onClick={calculateFootprint}
            className="eco-button-primary w-full text-center flex items-center justify-center gap-2"
          >
            <Trees className="w-4 h-4" />
            {t("btn.calculate")}
          </button>
        </div>
      </div>

      {}
      <div className="lg:col-span-5 flex flex-col justify-between" id="calculator-results">
        <div className="eco-card h-full flex flex-col justify-center text-center p-6 sm:p-8 space-y-6">
          {co2Emission === null ? (
            <div className="py-12 space-y-4" id="results-empty-state">
              <Trees className="w-16 h-16 theme-primary-color mx-auto opacity-30 animate-pulse" />
              <p className="text-sm theme-text-muted-color font-medium">
                {language === "es"
                  ? "Completa tus hábitos diarios y presiona calcular para evaluar tu impacto ecológico."
                  : "Fill in your daily habits and press calculate to assess your environmental score."}
              </p>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in" id="results-active-state">
              <h4 className="text-sm font-bold uppercase tracking-wider theme-primary-color font-sans-custom">
                {t("extra.results")}
              </h4>

              {}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border theme-border-color">
                <span className="text-3xl sm:text-4xl font-black theme-text-color font-mono">
                  {co2Emission} <span className="text-xs">Tons CO₂ / año</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider theme-text-muted-color block mt-1">
                  {t("extra.carbon")}
                </span>
              </div>

              {}
              <div className="p-4 theme-primary-bg-light border theme-primary-border rounded-2xl">
                <span className="text-3xl sm:text-4xl font-black theme-primary-color font-mono flex items-center justify-center gap-2">
                  <Trees className="w-8 h-8 text-emerald-500 fill-emerald-500/20" />
                  {treesRequired}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider theme-primary-color block mt-1">
                  {t("extra.equivalent")}
                </span>
                <p className="text-[10px] theme-text-muted-color mt-1 italic">
                  {t("extra.equivalent.desc")}
                </p>
              </div>

              {}
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 text-xs text-amber-700 dark:text-amber-400 p-4 rounded-xl text-left space-y-1">
                <p className="font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t("extra.advice")}
                </p>
                <p className="leading-relaxed font-medium">{getAdviceText()}</p>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default CarbonCalculator;
