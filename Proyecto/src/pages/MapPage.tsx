import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import Map from "../components/Map";
import { Compass } from "lucide-react";

export const MapPage: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="map-page-root">
      {/* Page Banner */}
      <Banner 
        title={t("map.title")} 
        subtitle={t("map.subtitle")}
        icon={<Compass className="w-8 h-8 text-white" />}
      />

      {/* Reusable Map Component */}
      <Map />
    </div>
  );
};

export default MapPage;
