import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import Gallery from "../components/Gallery";
import { Camera } from "lucide-react";

export const GalleryPage: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="gallery-page-root">
      {/* Page Banner */}
      <Banner 
        title={t("gallery.title")} 
        subtitle={t("gallery.subtitle")}
        icon={<Camera className="w-8 h-8 text-white" />}
      />

      {/* Reusable Gallery Component */}
      <Gallery />
    </div>
  );
};

export default GalleryPage;
