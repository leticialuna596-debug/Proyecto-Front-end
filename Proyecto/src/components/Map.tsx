import React, { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useApp } from "../context/AppContext";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Compass, 
  Info, 
  Globe, 
  Layers, 
  Sun, 
  Wind, 
  Activity, 
  ChevronRight,
  Flame
} from "lucide-react";

interface OfficeLocation {
  id: string;
  nameKey: string;
  city: string;
  country: string;
  coords: string;
  address: string;
  phone: string;
  email: string;
  co2Saved: string;
  nodes: number;
  x: number; // Percent relative on SVG map
  y: number; // Percent relative on SVG map
}

interface LocalStation {
  id: string;
  name: string;
  coords: string;
  address: string;
  phone: string;
  email: string;
  co2Saved: string;
  nodes: number;
  elevation: string;
  purpose: string;
  type: "solar" | "wind" | "thermal" | "control";
  x: number; // Percent relative on local Bolivia/Potosi SVG
  y: number; // Percent relative on local Bolivia/Potosi SVG
}

const OFFICES: OfficeLocation[] = [
  {
    id: "latam",
    nameKey: "map.hq.latam",
    city: "Potosí",
    country: "Bolivia",
    coords: "19.5836° S, 65.7531° W",
    address: "Calle Ayacucho 45, Potosí",
    phone: "+591 2 622 4811",
    email: "latam.hq@ecosphere-sol.com",
    co2Saved: "450 Tons / año",
    nodes: 124,
    x: 29, // South America
    y: 71
  },
  {
    id: "europe",
    nameKey: "map.hq.europe",
    city: "Copenhagen",
    country: "Denmark",
    coords: "55.6761° N, 12.5683° E",
    address: "Nørrebrogade 45, 2200 København N",
    phone: "+45 35 22 89 00",
    email: "europe.hq@ecosphere-sol.com",
    co2Saved: "1,200 Tons / año",
    nodes: 310,
    x: 48,
    y: 26
  },
  {
    id: "na",
    nameKey: "map.hq.na",
    city: "San Francisco",
    country: "USA",
    coords: "37.7749° N, 122.4194° W",
    address: "Suite 400, 100 Pine St, San Francisco, CA 94111",
    phone: "+1 415 882 1920",
    email: "usa.hq@ecosphere-sol.com",
    co2Saved: "850 Tons / año",
    nodes: 215,
    x: 18,
    y: 39
  }
];

const LOCAL_STATIONS: LocalStation[] = [
  {
    id: "potosi-hq",
    name: "Sede Central LATAM (Potosí)",
    coords: "19.5836° S, 65.7531° W",
    address: "Calle Ayacucho 45, Ciudad de Potosí",
    phone: "+591 2 622 4811",
    email: "latam.hq@ecosphere-sol.com",
    co2Saved: "450 Tons / año",
    nodes: 124,
    elevation: "4,060 metros",
    purpose: "Centro neurálgico de control y telecomunicaciones de la red andina.",
    type: "control",
    x: 52,
    y: 50
  },
  {
    id: "uyuni-solar",
    name: "Planta Solar Salar de Uyuni",
    coords: "20.3000° S, 67.2500° W",
    address: "Salar de Uyuni, Departamento de Potosí",
    phone: "+591 2 622 4812",
    email: "uyuni.solar@ecosphere-sol.com",
    co2Saved: "850 Tons / año",
    nodes: 310,
    elevation: "3,656 metros",
    purpose: "Generación de energía limpia aprovechando la máxima irradiancia solar del salar.",
    type: "solar",
    x: 25,
    y: 72
  },
  {
    id: "karachipampa-wind",
    name: "Planta Eólica Karachipampa",
    coords: "19.5600° S, 65.6800° W",
    address: "Complejo Karachipampa, Potosí",
    phone: "+591 2 622 4813",
    email: "wind.latam@ecosphere-sol.com",
    co2Saved: "280 Tons / año",
    nodes: 75,
    elevation: "3,980 metros",
    purpose: "Aerogeneradores de gran altitud para suministro eléctrico complementario.",
    type: "wind",
    x: 65,
    y: 42
  },
  {
    id: "cerro-rico-monitor",
    name: "Sonda Ambiental Cerro Rico",
    coords: "19.6100° S, 65.7500° W",
    address: "Cerro Rico de Potosí, Bolivia",
    phone: "+591 2 622 4814",
    email: "cerro.rico@ecosphere-sol.com",
    co2Saved: "150 Tons / año",
    nodes: 64,
    elevation: "4,800 metros",
    purpose: "Sensores IoT de estabilidad geológica, acidez hídrica e impacto minero.",
    type: "thermal",
    x: 54,
    y: 64
  }
];

export const Map: React.FC = () => {
  const { t, language } = useApp();
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>("latam");
  const [mapView, setMapView] = useState<"global" | "potosi">("potosi"); // Default to Potosí for maximum clarity on user's new hq
  const [selectedStationId, setSelectedStationId] = useState<string>("potosi-hq");

  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapRef.current) return;

    if (!leafletMapInstanceRef.current) {
      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([-19.5836, -65.7531], 9);

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 20
      }).addTo(map);

      leafletMapInstanceRef.current = map;
      markersLayerRef.current = L.layerGroup().addTo(map);

      // Force a resize fix on load
      setTimeout(() => {
        map.invalidateSize();
      }, 300);
    }

    return () => {
      if (leafletMapInstanceRef.current) {
        leafletMapInstanceRef.current.remove();
        leafletMapInstanceRef.current = null;
        markersLayerRef.current = null;
      }
    };
  }, []);

  // Update map markers and camera view dynamically
  useEffect(() => {
    const map = leafletMapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    // Leaflet marker styling using brand styles and Tailwind classes
    const createCustomMarkerIcon = (isSelected: boolean) => {
      return L.divIcon({
        className: "custom-leaflet-marker",
        html: `
          <div class="relative flex items-center justify-center w-8 h-8">
            ${isSelected ? '<span class="absolute inline-flex h-8 w-8 rounded-full opacity-60 animate-ping bg-indigo-600"></span>' : ''}
            <div class="relative w-6 h-6 rounded-full flex items-center justify-center border shadow-md transition-all duration-300 ${
              isSelected 
                ? 'bg-indigo-600 text-white border-transparent' 
                : 'bg-white text-indigo-600 border-indigo-600'
            }">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
    };

    if (mapView === "global") {
      OFFICES.forEach((office) => {
        let lat = 0;
        let lng = 0;
        if (office.id === "latam") { lat = -19.5836; lng = -65.7531; }
        else if (office.id === "europe") { lat = 55.6761; lng = 12.5683; }
        else if (office.id === "na") { lat = 37.7749; lng = -122.4194; }

        const isSelected = office.id === selectedOfficeId;
        const marker = L.marker([lat, lng], {
          icon: createCustomMarkerIcon(isSelected)
        }).addTo(markersLayer);

        marker.on("click", () => {
          setSelectedOfficeId(office.id);
        });

        if (isSelected) {
          map.setView([lat, lng], 4, { animate: true });
        }
      });
    } else {
      LOCAL_STATIONS.forEach((station) => {
        let lat = 0;
        let lng = 0;
        if (station.id === "potosi-hq") { lat = -19.5836; lng = -65.7531; }
        else if (station.id === "uyuni-solar") { lat = -20.3000; lng = -67.2500; }
        else if (station.id === "karachipampa-wind") { lat = -19.5600; lng = -65.6800; }
        else if (station.id === "cerro-rico-monitor") { lat = -19.6100; lng = -65.7500; }

        const isSelected = station.id === selectedStationId;
        const marker = L.marker([lat, lng], {
          icon: createCustomMarkerIcon(isSelected)
        }).addTo(markersLayer);

        marker.on("click", () => {
          setSelectedStationId(station.id);
        });

        if (isSelected) {
          map.setView([lat, lng], 10, { animate: true });
        }
      });
    }
    
    // Auto-invalidate size on switch
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [mapView, selectedOfficeId, selectedStationId]);

  // Automatically switch view modes when clicking main office tabs
  const handleOfficeSelect = (id: string) => {
    setSelectedOfficeId(id);
    if (id === "latam") {
      setMapView("potosi");
    } else {
      setMapView("global");
    }
  };

  const selectedOffice = OFFICES.find(o => o.id === selectedOfficeId) || OFFICES[0];
  const selectedStation = LOCAL_STATIONS.find(s => s.id === selectedStationId) || LOCAL_STATIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 theme-transition" id="map-component-root">
      
      {/* Left Column: Interactive Vector Map Canvas with View Toggle */}
      <div className="lg:col-span-7 flex flex-col space-y-4" id="map-canvas-container">
        
        {/* Toggle between Global view and Bolivia Detailed view */}
        <div className="flex bg-zinc-100 dark:bg-zinc-900 border theme-border-color p-1 rounded-2xl w-full max-w-md mx-auto" id="map-view-switcher">
          <button
            id="btn-view-global"
            onClick={() => setMapView("global")}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mapView === "global"
                ? "bg-white dark:bg-zinc-800 theme-text-color shadow-sm border border-black/5 dark:border-white/5"
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            }`}
          >
            <Globe className="w-4 h-4 text-zinc-500" />
            <span>{language === "es" ? "Vista Mundial" : "Global World Map"}</span>
          </button>
          <button
            id="btn-view-potosi"
            onClick={() => setMapView("potosi")}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mapView === "potosi"
                ? "bg-white dark:bg-zinc-800 theme-text-color shadow-sm border border-black/5 dark:border-white/5"
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            }`}
          >
            <Layers className="w-4 h-4 theme-primary-color" />
            <span>{language === "es" ? "Detalle Potosí, BO 🇧🇴" : "Potosí, Bolivia Inset"}</span>
          </button>
        </div>

        {/* Map Stage */}
        <div className="relative border theme-border-color theme-card-bg rounded-3xl overflow-hidden p-5 shadow-sm">
          
          {/* Header Legend */}
          <div className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border theme-border-color flex items-center gap-1.5 shadow-sm text-[10px] sm:text-xs font-bold theme-text-color">
            <Compass className="w-3.5 h-3.5 theme-primary-color animate-spin-slow" />
            <span>
              {mapView === "global" 
                ? (language === "es" ? "Presencia Global EcoSphere" : "EcoSphere Global Network") 
                : (language === "es" ? "Instalaciones IoT en Potosí, Bolivia" : "Potosí, Bolivia IoT Facilities")
              }
            </span>
          </div>

          {/* Interactive Leaflet Map container */}
          <div className="relative w-full aspect-[1.8/1] bg-slate-50 rounded-2xl overflow-hidden border theme-border-color shadow-inner z-0 mt-8" style={{ minHeight: "380px" }}>
            <div ref={mapRef} className="w-full h-full" style={{ minHeight: "380px" }} />
          </div>
        </div>

        {/* Dynamic Navigation selector tabs below the map canvas */}
        <div className="space-y-3" id="map-control-tabs-container">
          <div className="flex gap-2 justify-center flex-wrap" id="map-tabs-bar">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest w-full text-center block mb-1">
              {language === "es" ? "Sedes Principales Globales" : "Global Headquarters"}
            </span>
            {OFFICES.map((o) => (
              <button
                key={o.id}
                id={`tab-btn-${o.id}`}
                onClick={() => handleOfficeSelect(o.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold theme-transition cursor-pointer border ${
                  selectedOfficeId === o.id
                    ? "theme-primary-bg text-white border-transparent shadow-sm"
                    : "theme-card-bg theme-text-color border-slate-200 dark:border-zinc-800 hover:theme-primary-bg-light hover:theme-primary-color"
                }`}
              >
                {o.city === "Potosí" ? "Potosí, Bolivia 🇧🇴" : o.city}
              </button>
            ))}
          </div>

          {mapView === "potosi" && (
            <div className="bg-zinc-50 dark:bg-zinc-900/40 border theme-border-color rounded-2xl p-3 space-y-2 animate-fade-in" id="potosi-stations-quicklist">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest text-center block">
                {language === "es" ? "Estaciones Locales en Potosí" : "Potosí Local IoT Stations"}
              </span>
              <div className="flex gap-2 justify-center flex-wrap">
                {LOCAL_STATIONS.map((station) => (
                  <button
                    key={station.id}
                    id={`station-tab-btn-${station.id}`}
                    onClick={() => setSelectedStationId(station.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                      selectedStationId === station.id
                        ? "theme-primary-bg text-white border-transparent shadow-sm"
                        : "bg-white dark:bg-zinc-800 theme-text-color border-slate-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {station.name.split("(")[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Right Column: Office info sheet / metrics dashboard */}
      <div className="lg:col-span-5 flex flex-col justify-between" id="map-info-panel">
        <div className="eco-card h-full flex flex-col justify-between space-y-6" id="map-info-eco-card">
          
          {/* Detailed Info Card */}
          <div className="space-y-4">
            
            {/* Context Heading */}
            {mapView === "global" ? (
              <div className="border-b theme-border-color pb-4 animate-fade-in">
                <span className="text-[10px] font-bold uppercase tracking-wider theme-primary-color mb-1 block flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  {selectedOffice.country}
                </span>
                <h3 className="text-xl font-extrabold tracking-tight theme-text-color font-sans-custom">
                  {t(selectedOffice.nameKey)}
                </h3>
              </div>
            ) : (
              <div className="border-b theme-border-color pb-4 animate-fade-in">
                <span className="text-[10px] font-bold uppercase tracking-wider theme-primary-color mb-1 block flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  Bolivia • {selectedStation.elevation}
                </span>
                <h3 className="text-lg font-extrabold tracking-tight theme-text-color font-sans-custom">
                  {selectedStation.name}
                </h3>
                <p className="text-xs theme-text-muted-color font-medium mt-1 leading-relaxed">
                  {selectedStation.purpose}
                </p>
              </div>
            )}

            {/* Address parameters */}
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 theme-primary-color flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-semibold theme-text-color">
                    {mapView === "global" ? selectedOffice.address : selectedStation.address}
                  </p>
                  <p className="font-mono theme-text-muted-color text-[10px]">
                    {mapView === "global" ? selectedOffice.coords : selectedStation.coords}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 theme-primary-color flex-shrink-0" />
                <span className="font-semibold theme-text-color">
                  {mapView === "global" ? selectedOffice.phone : selectedStation.phone}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 theme-primary-color flex-shrink-0" />
                <span className="font-semibold theme-text-color font-mono">
                  {mapView === "global" ? selectedOffice.email : selectedStation.email}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 theme-primary-color flex-shrink-0" />
                <span className="font-semibold theme-text-color">
                  {t("contact.hours.desc")}
                </span>
              </div>
            </div>
          </div>

          {/* Telemetry metadata section */}
          <div className="theme-primary-bg-light border theme-primary-border rounded-2xl p-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider theme-primary-color flex items-center gap-1.5 font-sans-custom">
              <ShieldCheck className="w-4 h-4 animate-pulse" />
              {language === "es" ? "Estado Climático de Instalaciones" : "Facility Climate Metrics"}
            </h4>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/50 dark:bg-zinc-900/40 p-2.5 rounded-xl border theme-border-color">
                <span className="text-[10px] font-bold uppercase tracking-wider theme-text-muted-color block mb-0.5">
                  {language === "es" ? "Nodos IoT Activos" : "Active IoT Nodes"}
                </span>
                <span className="text-lg font-bold theme-text-color font-mono">
                  {mapView === "global" ? selectedOffice.nodes : selectedStation.nodes}
                </span>
              </div>

              <div className="bg-white/50 dark:bg-zinc-900/40 p-2.5 rounded-xl border theme-border-color">
                <span className="text-[10px] font-bold uppercase tracking-wider theme-text-muted-color block mb-0.5">
                  {language === "es" ? "CO₂ Reducido" : "CO₂ Reduced"}
                </span>
                <span className="text-sm font-bold theme-text-color">
                  {mapView === "global" ? selectedOffice.co2Saved : selectedStation.co2Saved}
                </span>
              </div>
            </div>
          </div>

          {/* Route widget visual helper */}
          <div className="flex items-center gap-2.5 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 px-3.5 py-3 rounded-xl border border-amber-200 dark:border-amber-900/30">
            <Info className="w-4 h-4 flex-shrink-0" />
            <p className="leading-relaxed text-[11px] font-semibold">
              {language === "es" 
                ? "Puedes agendar una visita guiada a nuestras oficinas de Potosí o a la estación solar del Salar de Uyuni enviando un correo al hub de soporte correspondiente."
                : "You can schedule a guided visitation to our Potosí offices or the Salar de Uyuni solar station by sending an email to the corresponding support hub."
              }
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Map;
