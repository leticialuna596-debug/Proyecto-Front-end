import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import { Hammer, Sun, Droplets, RefreshCw, Trees } from "lucide-react";

export const Services: React.FC = () => {
  const { t } = useApp();

  const services = [
    {
      id: "srv-solar",
      icon: <Sun className="w-5 h-5" />,
      titleKey: "services.item.solar.title",
      descKey: "services.item.solar.desc",
      imgUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80",
      metric: "99.2% Uptime"
    },
    {
      id: "srv-water",
      icon: <Droplets className="w-5 h-5" />,
      titleKey: "services.item.water.title",
      descKey: "services.item.water.desc",
      imgUrl: "https://images.unsplash.com/photo-1488330890490-c291ecf62571?auto=format&fit=crop&w=600&q=80",
      metric: "1.2M L / día"
    },
    {
      id: "srv-waste",
      icon: <RefreshCw className="w-5 h-5" />,
      titleKey: "services.item.waste.title",
      descKey: "services.item.waste.desc",
      imgUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80",
      metric: "-30% Combust."
    },
    {
      id: "srv-forest",
      icon: <Trees className="w-5 h-5" />,
      titleKey: "services.item.forest.title",
      descKey: "services.item.forest.desc",
      imgUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80",
      metric: "12k Has Proteg."
    }
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="services-page-root">
      
      {/* Banner */}
      <Banner 
        title={t("services.title")} 
        subtitle={t("services.subtitle")}
        icon={<Hammer className="w-8 h-8 text-white" />}
      />

      {/* Services List paired with Images */}
      <div className="space-y-8" id="services-list-container">
        <h3 className="text-xl font-extrabold tracking-tight theme-text-color font-sans-custom">
          {t("services.list.title")}
        </h3>

        <div className="space-y-8">
          {services.map((srv, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={srv.id} 
                id={`service-row-${srv.id}`}
                className={`flex flex-col lg:flex-row gap-8 items-center bg-white dark:bg-zinc-900 border theme-border-color rounded-3xl p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-md ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image side */}
                <div className="w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden relative border theme-border-color">
                  <img 
                    src={srv.imgUrl} 
                    alt={t(srv.titleKey)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-3 py-1 rounded-full border theme-border-color text-[10px] font-mono font-bold theme-primary-color shadow-sm">
                    {srv.metric}
                  </div>
                </div>

                {/* Info side */}
                <div className="w-full lg:w-1/2 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl theme-primary-bg-light flex items-center justify-center theme-primary-color">
                      {srv.icon}
                    </div>
                    <h4 className="text-lg font-extrabold tracking-tight theme-text-color font-sans-custom">
                      {t(srv.titleKey)}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm theme-text-muted-color leading-relaxed font-medium">
                    {t(srv.descKey)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default Services;
