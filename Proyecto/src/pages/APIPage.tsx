import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { fetchHubWeather, HUBS, HubWeatherData, getWeatherCondition } from "../utils/api";
import Banner from "../components/Banner";
import { 
  CloudSun, 
  RefreshCw, 
  Thermometer, 
  Wind, 
  Eye, 
  MapPin, 
  AlertCircle 
} from "lucide-react";

export const APIPage: React.FC = () => {
  const { t, language } = useApp();
  const [weatherData, setWeatherData] = useState<Record<string, HubWeatherData | null>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<string>("");

  const loadAllWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const results: Record<string, HubWeatherData> = {};
      
      
      await Promise.all(
        HUBS.map(async (hub) => {
          const data = await fetchHubWeather(hub.lat, hub.lon);
          results[hub.id] = data;
        })
      );

      setWeatherData(results);
      setLastRefreshed(new Date().toLocaleTimeString());
    } catch (e: any) {
      setError(e.message || "Failed to fetch telemetry weather data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllWeather();
  }, []);

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="api-page-root">
      
      {/* Page Banner */}
      <Banner 
        title={t("api.title")} 
        subtitle={t("api.subtitle")}
        icon={<CloudSun className="w-8 h-8 text-white animate-bounce-slow" />}
      />

      {/* Control Actions / Loading & Refresh State */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" id="api-control-bar">
        <div>
          {lastRefreshed && (
            <p className="text-xs theme-text-muted-color font-mono">
              {t("api.lastUpdate")}: <span className="font-bold theme-primary-color">{lastRefreshed}</span>
            </p>
          )}
        </div>
        <button
          id="api-refresh-btn"
          onClick={loadAllWeather}
          disabled={loading}
          className="eco-button-primary text-xs flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          {loading ? t("btn.saving") : (language === "es" ? "Actualizar clima" : "Refresh climate")}
        </button>
      </div>

      {/* Loading state display */}
      {loading && Object.keys(weatherData).length === 0 && (
        <div className="eco-card text-center py-20 space-y-4" id="api-loading-box">
          <RefreshCw className="w-12 h-12 theme-primary-color mx-auto animate-spin" />
          <p className="text-sm theme-text-muted-color font-semibold">
            {t("api.load")}
          </p>
        </div>
      )}

      {/* Error state display */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-xs text-red-700 dark:text-red-400 p-5 rounded-2xl" id="api-error-box">
          <AlertCircle className="w-6 h-6 flex-shrink-0" />
          <div className="space-y-1">
            <p className="font-extrabold">{t("api.error")}</p>
            <p className="font-mono text-[10px] opacity-80">{error}</p>
          </div>
        </div>
      )}

      {/* Dashboard cards rendering weather telemetry */}
      {(!loading || Object.keys(weatherData).length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in" id="api-weather-grid">
          {HUBS.map((hub) => {
            const data = weatherData[hub.id];
            
            return (
              <div 
                key={hub.id} 
                id={`weather-card-${hub.id}`}
                className="eco-card flex flex-col justify-between"
              >
                {/* City name & pinpoint */}
                <div className="border-b theme-border-color pb-3 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider theme-primary-color flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {hub.city.split(",")[1].trim()}
                  </span>
                  <h4 className="font-extrabold text-base theme-text-color font-sans-custom">
                    {t(hub.nameKey).split("-")[1]?.trim() || hub.city.split(",")[0]}
                  </h4>
                </div>

                {/* Main Metrics display */}
                {data ? (
                  <div className="py-6 space-y-6">
                    {/* Temperature */}
                    <div className="text-center space-y-1">
                      <span className="text-4xl sm:text-5xl font-black theme-text-color font-mono inline-flex items-start">
                        {data.temperature}
                        <span className="text-lg font-bold">°C</span>
                      </span>
                      <p className="text-xs font-semibold theme-text-muted-color flex items-center justify-center gap-1 uppercase tracking-wide">
                        <Thermometer className="w-3.5 h-3.5 text-red-500" />
                        {getWeatherCondition(data.weatherCode, language)}
                      </p>
                    </div>

                    {/* Wind and sky details */}
                    <div className="grid grid-cols-2 gap-2 text-xs border-t theme-border-color pt-4">
                      <div className="p-2.5 bg-zinc-50 dark:bg-zinc-900/40 rounded-xl text-center border theme-border-color">
                        <span className="text-[10px] font-bold uppercase tracking-wider theme-text-muted-color block mb-1">
                          {t("api.wind")}
                        </span>
                        <span className="font-mono font-bold theme-text-color flex items-center justify-center gap-1">
                          <Wind className="w-3.5 h-3.5 text-blue-500" />
                          {data.windSpeed} <span className="text-[10px]">km/h</span>
                        </span>
                      </div>

                      <div className="p-2.5 bg-zinc-50 dark:bg-zinc-900/40 rounded-xl text-center border theme-border-color">
                        <span className="text-[10px] font-bold uppercase tracking-wider theme-text-muted-color block mb-1">
                          {language === "es" ? "Iluminación" : "Illumination"}
                        </span>
                        <span className="font-semibold theme-text-color uppercase">
                          {data.isDay ? (language === "es" ? "Día" : "Day") : (language === "es" ? "Noche" : "Night")}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-xs theme-text-muted-color animate-pulse">
                    {language === "es" ? "Cargando métricas de estación..." : "Loading station metrics..."}
                  </div>
                )}

                {/* Technical Coordinates footer */}
                <div className="text-[10px] font-mono theme-text-muted-color border-t theme-border-color pt-3 mt-auto flex justify-between items-center">
                  <span>LAT: {hub.lat}°</span>
                  <span>LON: {hub.lon}°</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default APIPage;
