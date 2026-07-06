import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import CarbonCalculator from "../components/CarbonCalculator";
import { Trees } from "lucide-react";

export const ExtraPage: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="extra-page-root">
      {/* Page Banner */}
      <Banner 
        title={t("extra.title")} 
        subtitle={t("extra.subtitle")}
        icon={<Trees className="w-8 h-8 text-white" />}
      />

      {/* Carbon Calculator */}
      <CarbonCalculator />
    </div>
  );
};

export default ExtraPage;
