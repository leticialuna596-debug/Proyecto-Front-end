import React from "react";
import { useApp } from "../context/AppContext";

interface BannerProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export const Banner: React.FC<BannerProps> = ({ title, subtitle, icon }) => {
  const { theme } = useApp();

  
  const getSkewClass = () => {
    switch (theme) {
      case "ocean":
        return "bg-sky-500";
      case "solar":
        return "bg-amber-500";
      default: // emerald
        return "bg-indigo-500";
    }
  };

  return (
    <div 
      className="relative overflow-hidden py-10 md:py-12 px-6 md:px-10 bg-slate-50 dark:bg-zinc-900 rounded-2xl mb-8 border border-slate-200 dark:border-zinc-800"
      id="reusable-app-banner"
    >
      {}
      <div className={`absolute top-0 right-0 w-1/3 h-full ${getSkewClass()} transform skew-x-12 translate-x-20 opacity-15 pointer-events-none`}></div>

      <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row items-center md:justify-between gap-6 z-10">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-extrabold theme-text-color tracking-tight font-sans-custom">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs md:text-sm theme-text-muted-color max-w-2xl font-sans-custom font-medium">
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div className="banner-icon-container flex-shrink-0 bg-white dark:bg-zinc-800 p-3.5 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-sm animate-bounce-slow">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

export default Banner;
