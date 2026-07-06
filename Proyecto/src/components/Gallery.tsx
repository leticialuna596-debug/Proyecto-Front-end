import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  Camera, 
  MapPin, 
  Cpu, 
  Sparkles, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight, 
  X,
  Layers
} from "lucide-react";

interface GalleryItem {
  id: string;
  category: "solar" | "forest" | "water" | "wind";
  titleKey: string;
  descKey: string;
  imageUrl: string;
  specs: {
    location: string;
    tech: string;
    impact: string;
    resolution: string;
    efficiency: string;
  };
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    category: "solar",
    titleKey: "gallery.img1.title",
    descKey: "gallery.img1.desc",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
    specs: {
      location: "Atacama, Chile",
      tech: "Bifacial Photovoltaic + AI SunTrackers",
      impact: "1,450 Ton CO₂ / año",
      resolution: "6000 x 4000 px",
      efficiency: "24.6%"
    }
  },
  {
    id: "gal-2",
    category: "forest",
    titleKey: "gallery.img2.title",
    descKey: "gallery.img2.desc",
    imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
    specs: {
      location: "Valdivia, Chile",
      tech: "IoT FireSense Nodes + Drones LiDAR",
      impact: "12,400 Hectáreas protegidas",
      resolution: "5400 x 3600 px",
      efficiency: "99.8% prec."
    }
  },
  {
    id: "gal-3",
    category: "water",
    titleKey: "gallery.img3.title",
    descKey: "gallery.img3.desc",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
    specs: {
      location: "Copenhagen, Denmark",
      tech: "Osmosis Reversa con Membrana IoT",
      impact: "1.2M Litros recuperados / día",
      resolution: "4800 x 3200 px",
      efficiency: "98.2% pur."
    }
  },
  {
    id: "gal-4",
    category: "wind",
    titleKey: "gallery.img4.title",
    descKey: "gallery.img4.desc",
    imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80",
    specs: {
      location: "Mar del Norte, Europa",
      tech: "Turbinas Eólicas Offshore de Bajo Arrastre",
      impact: "3,800 Ton CO₂ / año",
      resolution: "5600 x 3700 px",
      efficiency: "15 MW / turbina"
    }
  }
];

export const Gallery: React.FC = () => {
  const { t, language } = useApp();
  const [filter, setFilter] = useState<"all" | "solar" | "forest" | "water" | "wind">("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredItems = filter === "all" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex === null) return;
    setActivePhotoIndex(prev => (prev === 0 ? filteredItems.length - 1 : prev! - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex === null) return;
    setActivePhotoIndex(prev => (prev === filteredItems.length - 1 ? 0 : prev! + 1));
  };

  return (
    <div className="space-y-8 theme-transition" id="gallery-component-root">
      {/* Category Selection Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2" id="gallery-category-filters">
        {(["all", "solar", "forest", "water", "wind"] as const).map((cat) => (
          <button
            key={cat}
            id={`filter-btn-${cat}`}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 capitalize cursor-pointer ${
              filter === cat
                ? "theme-primary-bg text-white shadow-md scale-105"
                : "theme-card-bg theme-text-color border theme-border-color hover:theme-primary-bg-light hover:theme-primary-color"
            }`}
          >
            {cat === "all" ? (language === "es" ? "Todos" : "All") : cat}
          </button>
        ))}
      </div>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-photos-grid">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            id={`gallery-card-${item.id}`}
            onClick={() => setActivePhotoIndex(index)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border theme-border-color theme-card-bg shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
          >
            {}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-100">
              <img
                src={item.imageUrl}
                alt={t(item.titleKey)}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-xs font-semibold flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5" />
                  {language === "es" ? "Expandir ficha técnica" : "Expand tech spec"}
                </span>
              </div>
            </div>

            {}
            <div className="p-4 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider theme-primary-bg-light theme-primary-color">
                {item.category}
              </span>
              <h3 className="font-bold text-sm tracking-tight theme-text-color line-clamp-1 font-sans-custom">
                {t(item.titleKey)}
              </h3>
              <p className="text-xs theme-text-muted-color line-clamp-2">
                {t(item.descKey)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {}
      {activePhotoIndex !== null && filteredItems[activePhotoIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setActivePhotoIndex(null)}
          id="gallery-lightbox-modal"
        >
          {}
          <div
            className="relative max-w-5xl w-full theme-card-bg rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh] theme-transition"
            onClick={(e) => e.stopPropagation()}
            id="lightbox-card-body"
          >
            {}
            <button
              id="lightbox-close-btn"
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white cursor-pointer transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {}
            <div className="relative flex-1 bg-zinc-950 flex items-center justify-center min-h-[300px] lg:min-h-0">
              <img
                src={filteredItems[activePhotoIndex].imageUrl}
                alt={t(filteredItems[activePhotoIndex].titleKey)}
                referrerPolicy="no-referrer"
                className="max-h-[50vh] lg:max-h-[80vh] w-full object-contain"
              />

              {}
              <button
                id="lightbox-prev-btn"
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm cursor-pointer transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                id="lightbox-next-btn"
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm cursor-pointer transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {}
            <div className="w-full lg:w-96 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[40vh] lg:max-h-none border-t lg:border-t-0 lg:border-l theme-border-color theme-transition">
              <div className="space-y-6">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider theme-primary-bg-light theme-primary-color mb-2">
                    {filteredItems[activePhotoIndex].category}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight theme-text-color font-sans-custom">
                    {t(filteredItems[activePhotoIndex].titleKey)}
                  </h2>
                </div>

                <p className="text-sm theme-text-muted-color leading-relaxed">
                  {t(filteredItems[activePhotoIndex].descKey)}
                </p>

                {}
                <div className="border-t theme-border-color pt-6 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider theme-text-muted-color flex items-center gap-1 font-sans-custom">
                    <Layers className="w-3.5 h-3.5 theme-primary-color" />
                    {language === "es" ? "Especificaciones de Ingeniería" : "Engineering Specifications"}
                  </h3>

                  <div className="grid grid-cols-1 gap-3 text-xs">
                    <div className="flex justify-between items-center py-2 border-b theme-border-color border-dashed">
                      <span className="font-medium theme-text-muted-color flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 theme-primary-color" />
                        {t("gallery.spec.location")}
                      </span>
                      <span className="font-semibold theme-text-color">
                        {filteredItems[activePhotoIndex].specs.location}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b theme-border-color border-dashed">
                      <span className="font-medium theme-text-muted-color flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 theme-primary-color" />
                        {t("gallery.spec.tech")}
                      </span>
                      <span className="font-semibold theme-text-color text-right max-w-[180px] truncate" title={filteredItems[activePhotoIndex].specs.tech}>
                        {filteredItems[activePhotoIndex].specs.tech}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b theme-border-color border-dashed">
                      <span className="font-medium theme-text-muted-color flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 theme-primary-color" />
                        {t("gallery.spec.impact")}
                      </span>
                      <span className="font-semibold theme-text-color">
                        {filteredItems[activePhotoIndex].specs.impact}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b theme-border-color border-dashed">
                      <span className="font-medium theme-text-muted-color flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 theme-primary-color" />
                        Resolución Cam
                      </span>
                      <span className="font-semibold theme-text-color font-mono">
                        {filteredItems[activePhotoIndex].specs.resolution}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium theme-text-muted-color flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 theme-primary-color" />
                        Eficiencia
                      </span>
                      <span className="font-semibold theme-text-color">
                        {filteredItems[activePhotoIndex].specs.efficiency}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t theme-border-color mt-6 text-center">
                <button
                  id="lightbox-close-panel-btn"
                  onClick={() => setActivePhotoIndex(null)}
                  className="eco-button-primary w-full text-sm"
                >
                  {t("btn.close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
