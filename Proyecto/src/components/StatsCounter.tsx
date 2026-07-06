import React from "react";
import { useApp } from "../context/AppContext";
import { Trees, ShieldAlert, Cpu, Globe } from "lucide-react";

export const StatsCounter: React.FC = () => {
  const { t } = useApp();

  const metrics = [
    {
      id: "co2",
      icon: <Trees className="w-5 h-5 text-emerald-500" />,
      value: "8,420",
      labelKey: "home.stat.co2"
    },
    {
      id: "projects",
      icon: <ShieldAlert className="w-5 h-5 text-blue-500" />,
      value: "45",
      labelKey: "home.stat.projects"
    },
    {
      id: "countries",
      icon: <Globe className="w-5 h-5 text-indigo-500" />,
      value: "14",
      labelKey: "home.stat.countries"
    },
    {
      id: "devices",
      icon: <Cpu className="w-5 h-5 text-amber-500" />,
      value: "1,240+",
      labelKey: "map.info.select"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stats-counter-grid">
      {metrics.map((item) => (
        <div 
          key={item.id} 
          id={`stat-card-${item.id}`}
          className="eco-card text-center flex flex-col items-center justify-center space-y-2 p-5"
        >
          <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
            {item.icon}
          </div>
          <p className="text-2xl sm:text-3xl font-black tracking-tight theme-text-color font-sans-custom">
            {item.value}
          </p>
          <p className="text-xs font-semibold theme-text-muted-color">
            {item.id === "devices" 
              ? (t("nav.home") === "Inicio" ? "Nodos en línea" : "Connected IoT Nodes")
              : t(item.labelKey)
            }
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCounter;
