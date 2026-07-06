import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export type Language = "es" | "en";
export type FontType = "sans" | "serif" | "mono";
export type FontSize = "sm" | "md" | "lg" | "xl" | "xxl";
export type ThemeColor = "emerald" | "ocean" | "solar";

export interface ProjectProposal {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  contactName: string;
  contactEmail: string;
  date: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  font: FontType;
  setFont: (font: FontType) => void;
  size: FontSize;
  setSize: (size: FontSize) => void;
  theme: ThemeColor;
  setTheme: (theme: ThemeColor) => void;
  proposals: ProjectProposal[];
  addProposal: (proposal: Omit<ProjectProposal, "id" | "date">) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);


const translations: Record<Language, Record<string, string>> = {
  es: {
    // Nav & General
    "nav.home": "Inicio",
    "nav.about": "Nosotros",
    "nav.services": "Servicios",
    "nav.gallery": "Galería",
    "nav.map": "Ubicación",
    "nav.form": "Propuestas",
    "nav.api": "Clima R&D",
    "nav.settings": "Ajustes",
    "nav.extra": "Eco Calculadora",
    "nav.contact": "Contacto",
    "btn.readMore": "Leer más",
    "btn.contactUs": "Contáctanos",
    "btn.submit": "Enviar Propuesta",
    "btn.clear": "Limpiar",
    "btn.calculate": "Calcular Impacto",
    "btn.saving": "Guardando...",
    "btn.close": "Cerrar",
    "footer.rights": "Todos los derechos reservados. Proyecto INF460.",
    "footer.desc": "Liderando la transición hacia un futuro tecnológico y sostenible.",

    // Home Page
    "home.hero.title": "Tecnología para un Planeta Sostenible",
    "home.hero.subtitle": "Desarrollamos soluciones de ingeniería verde basadas en IoT, Inteligencia Artificial y energías limpias para mitigar el cambio climático.",
    "home.cta.primary": "Explorar Servicios",
    "home.cta.secondary": "Configurar Entorno",
    "home.section.title": "Nuestra Misión Ambiental",
    "home.section.desc": "En EcoSphere Solutions diseñamos infraestructura ecológica modular. Creemos que la tecnología avanzada y la conservación de la biodiversidad deben avanzar de la mano.",
    "home.stat.co2": "CO₂ Evitado (Tons)",
    "home.stat.projects": "Proyectos Activos",
    "home.stat.countries": "Países",
    "home.card.title1": "Redes Solares Inteligentes",
    "home.card.desc1": "Monitoreo en tiempo real de microrredes fotovoltaicas industriales.",
    "home.card.title2": "Restauración IoT",
    "home.card.desc2": "Dispositivos conectados para analizar la humedad del suelo y reforestar con drones.",
    "home.card.title3": "Eficiencia Hídrica",
    "home.card.desc3": "Sensores acústicos de fugas para optimizar el suministro de agua urbana.",

    // About Page
    "about.title": "Sobre EcoSphere Solutions",
    "about.subtitle": "Desde 2018 impulsando la convergencia entre software robusto y cuidado del ecosistema.",
    "about.history.title": "Nuestra Historia",
    "about.history.desc": "Comenzamos como un proyecto académico de investigación en ingeniería (INF460) y hoy somos un hub global con tres sedes estratégicas dedicadas al diseño ambiental automatizado.",
    "about.values.title": "Nuestros Valores",
    "about.value.sustainability": "Sustentabilidad",
    "about.value.sustainability.desc": "Cada línea de código que escribimos busca reducir la huella de carbono digital y física.",
    "about.value.innovation": "Innovación Disruptiva",
    "about.value.innovation.desc": "Aplicamos algoritmos de vanguardia para predecir catástrofes y maximizar recursos.",
    "about.value.integrity": "Integridad Científica",
    "about.value.integrity.desc": "Nuestras métricas de reducción están validadas por laboratorios climáticos internacionales.",
    "about.team.title": "Nuestro Equipo Lider",
    "about.team.role1": "Directora Ejecutiva & Fundadora",
    "about.team.role2": "Director de Tecnología R&D",
    "about.team.role3": "Especialista en Bioclimatología",

    // Services Page
    "services.title": "Portafolio de Soluciones",
    "services.subtitle": "Diseñamos productos de software y hardware con un impacto ambiental medible.",
    "services.list.title": "Módulos de Servicio Integrados",
    "services.item.solar.title": "Energía Solar Distribuida",
    "services.item.solar.desc": "Inversores inteligentes conectados a la nube que adaptan la carga de baterías según el pronóstico climático, aumentando la vida útil en un 40%.",
    "services.item.water.title": "Recolección de Lluvia Automatizada",
    "services.item.water.desc": "Sistemas de filtrado automatizados con control de válvulas por microcontroladores, ideales para zonas industriales y comunidades con estrés hídrico.",
    "services.item.waste.title": "Gestión de Residuos Inteligente",
    "services.item.waste.desc": "Contenedores con sensores de llenado ultrasónicos y clasificación guiada por visión computacional para optimizar las rutas de recolección en un 30%.",
    "services.item.forest.title": "Reforestación Acelerada",
    "services.item.forest.desc": "Siembra automatizada mediante drones equipados con cápsulas de semillas inteligentes biodegradables y monitoreo multiespectral satelital.",

    // Contact Page
    "contact.title": "Contáctanos",
    "contact.subtitle": "¿Tienes dudas sobre nuestras soluciones o deseas programar una auditoría de eficiencia verde?",
    "contact.form.title": "Formulario de Contacto",
    "contact.form.name": "Nombre completo",
    "contact.form.email": "Correo electrónico",
    "contact.form.message": "Mensaje o consulta",
    "contact.form.success": "¡Mensaje recibido con éxito! Te contactaremos pronto.",
    "contact.info.title": "Oficinas Centrales",
    "contact.hours.title": "Horario de Atención",
    "contact.hours.desc": "Lunes a Viernes: 09:00 - 18:00 (Hora local de cada sede)",

    // Gallery Page
    "gallery.title": "Galería de Proyectos en Terreno",
    "gallery.subtitle": "Inspecciona los detalles técnicos y características de nuestras principales instalaciones activas.",
    "gallery.spec.location": "Ubicación",
    "gallery.spec.tech": "Tecnología",
    "gallery.spec.impact": "Impacto Anual",
    "gallery.img1.title": "Planta Solar Atacama Nexus",
    "gallery.img1.desc": "Instalación fotovoltaica flotante que reduce la evaporación del agua industrial.",
    "gallery.img2.title": "Monitoreo Forestal en Valdivia",
    "gallery.img2.desc": "Sensores IoT instalados en el dosel boscoso para detectar alertas de incendios tempranos.",
    "gallery.img3.title": "Planta de Agua Dinamarca",
    "gallery.img3.desc": "Sistemas circulares de recuperación que purifican el 98% de efluentes pesados.",
    "gallery.img4.title": "Aerogeneradores Costeros",
    "gallery.img4.desc": "Turbinas de bajo arrastre optimizadas para vientos de baja intensidad.",

    // Map Page
    "map.title": "Presencia Global Interactiva",
    "map.subtitle": "Explora la geolocalización de nuestras sedes principales y centros de investigación ambiental.",
    "map.info.select": "Selecciona una sede en el mapa para ver los detalles de contacto.",
    "map.hq.latam": "Sede LATAM - Potosí, Bolivia",
    "map.hq.europe": "Sede Europa - Copenhague, Dinamarca",
    "map.hq.na": "Sede Norteamérica - San Francisco, EE.UU.",

    // Form Page
    "form.title": "Registro de Iniciativas Verdes",
    "form.subtitle": "Presenta tu idea o proyecto ecológico para recibir financiamiento o asesoría de ingeniería.",
    "form.section.new": "Nueva Propuesta de Proyecto",
    "form.label.title": "Título del Proyecto",
    "form.label.desc": "Descripción Detallada",
    "form.label.category": "Categoría Tecnológica",
    "form.label.budget": "Presupuesto Estimado ($ USD)",
    "form.label.name": "Nombre de Contacto",
    "form.label.email": "Correo de Contacto",
    "form.cat.energy": "Energía Renovable",
    "form.cat.water": "Conservación de Agua",
    "form.cat.waste": "Economía Circular",
    "form.cat.reforest": "Reforestación / Agricultura",
    "form.list.title": "Propuestas Registradas Activas",
    "form.list.empty": "Aún no hay propuestas registradas. ¡Sé el primero en postular tu iniciativa!",
    "form.success": "¡Propuesta de proyecto registrada con éxito!",

    // API Page
    "api.title": "Estaciones Climáticas R&D (Consumo de API)",
    "api.subtitle": "Métricas en tiempo real consultadas de forma externa mediante Open-Meteo API para nuestras ubicaciones de monitoreo.",
    "api.wind": "Velocidad del viento",
    "api.temp": "Temperatura",
    "api.code": "Estado del cielo",
    "api.load": "Cargando datos climáticos en tiempo real...",
    "api.error": "No se pudo consultar el servidor climático externo. Por favor, reintenta más tarde.",
    "api.lastUpdate": "Última actualización externa",

    // Settings Page
    "settings.title": "Panel de Accesibilidad y Estilo",
    "settings.subtitle": "Configura los parámetros visuales, idioma y tipografía de toda la plataforma.",
    "settings.section.lang": "Selección de Idioma (Language)",
    "settings.section.theme": "Combinación de Colores (Theme)",
    "settings.section.font": "Tipo de Tipografía (Font Family)",
    "settings.section.size": "Tamaño de Tipografía (Text Size)",
    "settings.theme.emerald": "Mínimo Índigo (Índigo y Pizarra)",
    "settings.theme.ocean": "Mínimo Cielo (Celeste y Zinc)",
    "settings.theme.solar": "Mínimo Brasa (Ámbar y Piedra)",
    "settings.size.sm": "Pequeño (14px)",
    "settings.size.md": "Medio (15px)",
    "settings.size.lg": "Normal (16px) - Por defecto",
    "settings.size.xl": "Grande (18px)",
    "settings.size.xxl": "Extra Grande (20px)",

    // Extra/Calculator Page
    "extra.title": "Calculadora de Huella Ecológica",
    "extra.subtitle": "Calcula el impacto estimado de tus hábitos de consumo diario y su equivalencia en plantación forestal.",
    "extra.q1": "¿Cuánto dura tu ducha diaria promedio (minutos)?",
    "extra.q2": "¿Cuál es tu método principal de transporte diario?",
    "extra.q2.car": "Automóvil de gasolina / diésel",
    "extra.q2.electric": "Vehículo eléctrico / híbrido",
    "extra.q2.public": "Transporte público (Metro/Bus)",
    "extra.q2.active": "Bicicleta / Caminata",
    "extra.q3": "¿Cuánta carne o productos de origen animal consumes?",
    "extra.q3.high": "Consumo diario alto",
    "extra.q3.mid": "Consumo moderado",
    "extra.q3.low": "Vegetariano / Vegano",
    "extra.q4": "¿Reciclas habitualmente tus residuos?",
    "extra.q4.yes": "Sí, casi todo",
    "extra.q4.no": "No suelo reciclar",
    "extra.results": "Tus Resultados Estimados",
    "extra.carbon": "Huella de carbono anual estimada",
    "extra.equivalent": "Equivalencia en árboles",
    "extra.equivalent.desc": "Árboles nativos que necesitas plantar para compensar tu huella este año.",
    "extra.advice": "Consejo EcoSphere"
  },
  en: {
    // Nav & General
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.gallery": "Gallery",
    "nav.map": "Location",
    "nav.form": "Proposals",
    "nav.api": "Weather R&D",
    "nav.settings": "Settings",
    "nav.extra": "Eco Calculator",
    "nav.contact": "Contact",
    "btn.readMore": "Read more",
    "btn.contactUs": "Contact Us",
    "btn.submit": "Submit Proposal",
    "btn.clear": "Clear",
    "btn.calculate": "Calculate Impact",
    "btn.saving": "Saving...",
    "btn.close": "Close",
    "footer.rights": "All rights reserved. Project INF460.",
    "footer.desc": "Leading the transition to a sustainable technological future.",

    // Home Page
    "home.hero.title": "Technology for a Sustainable Planet",
    "home.hero.subtitle": "We develop green engineering solutions powered by IoT, Artificial Intelligence, and clean energy to mitigate climate change.",
    "home.cta.primary": "Explore Services",
    "home.cta.secondary": "Configure Environment",
    "home.section.title": "Our Environmental Mission",
    "home.section.desc": "At EcoSphere Solutions we design modular ecological infrastructure. We believe that advanced technology and biodiversity conservation must go hand in hand.",
    "home.stat.co2": "CO₂ Prevented (Tons)",
    "home.stat.projects": "Active Projects",
    "home.stat.countries": "Countries",
    "home.card.title1": "Smart Solar Grids",
    "home.card.desc1": "Real-time monitoring of industrial photovoltaic microgrids.",
    "home.card.title2": "IoT Restoration",
    "home.card.desc2": "Connected devices to analyze soil moisture and reforest with drones.",
    "home.card.title3": "Water Efficiency",
    "home.card.desc3": "Acoustic leak sensors to optimize urban water supplies.",

    // About Page
    "about.title": "About EcoSphere Solutions",
    "about.subtitle": "Since 2018 driving the convergence between robust software and ecological care.",
    "about.history.title": "Our History",
    "about.history.desc": "We started as an academic engineering research project (INF460) and today we are a global hub with three strategic offices dedicated to automated environmental design.",
    "about.values.title": "Our Values",
    "about.value.sustainability": "Sustainability",
    "about.value.sustainability.desc": "Every line of code we write aims to reduce our digital and physical carbon footprint.",
    "about.value.innovation": "Disruptive Innovation",
    "about.value.innovation.desc": "We apply cutting-edge algorithms to predict disasters and maximize resource efficiency.",
    "about.value.integrity": "Scientific Integrity",
    "about.value.integrity.desc": "Our reduction metrics are fully validated by leading international climate laboratories.",
    "about.team.title": "Our Leadership Team",
    "about.team.role1": "Chief Executive Officer & Founder",
    "about.team.role2": "Director of Technology R&D",
    "about.team.role3": "Bioclimatologist Specialist",

    // Services Page
    "services.title": "Solutions Portfolio",
    "services.subtitle": "We design software and hardware products with a measurable environmental impact.",
    "services.list.title": "Integrated Service Modules",
    "services.item.solar.title": "Distributed Solar Energy",
    "services.item.solar.desc": "Smart cloud-connected inverters that adapt battery charging cycles based on weather forecasts, extending lifespan by 40%.",
    "services.item.water.title": "Automated Rain Harvesting",
    "services.item.water.desc": "Automated filtration systems with microcontrolled valves, ideal for industrial zones and communities with water stress.",
    "services.item.waste.title": "Intelligent Waste Management",
    "services.item.waste.desc": "Containers with ultrasonic level sensors and computer vision-guided sorting to optimize recycling collection routes by 30%.",
    "services.item.forest.title": "Accelerated Reforestation",
    "services.item.forest.desc": "Automated seeding using drones equipped with smart, biodegradable seed capsules and sat-based multispectral monitoring.",

    // Contact Page
    "contact.title": "Contact Us",
    "contact.subtitle": "Do you have questions about our solutions or wish to schedule a green efficiency audit?",
    "contact.form.title": "Contact Form",
    "contact.form.name": "Full name",
    "contact.form.email": "Email address",
    "contact.form.message": "Message or inquiry",
    "contact.form.success": "Message received successfully! We will contact you soon.",
    "contact.info.title": "Central Offices",
    "contact.hours.title": "Working Hours",
    "contact.hours.desc": "Monday to Friday: 09:00 - 18:00 (Local time of each branch)",

    // Gallery Page
    "gallery.title": "Field Projects Gallery",
    "gallery.subtitle": "Inspect the technical details and characteristics of our main active field installations.",
    "gallery.spec.location": "Location",
    "gallery.spec.tech": "Technology",
    "gallery.spec.impact": "Annual Impact",
    "gallery.img1.title": "Atacama Nexus Solar Plant",
    "gallery.img1.desc": "Floating photovoltaic installation reducing industrial water evaporation.",
    "gallery.img2.title": "Valdivia Forest Monitoring",
    "gallery.img2.desc": "IoT sensors installed on the forest canopy to trigger early fire alerts.",
    "gallery.img3.title": "Denmark Water Facility",
    "gallery.img3.desc": "Circular recovery systems purifying 98% of heavy industrial wastewater.",
    "gallery.img4.title": "Offshore Wind Turbines",
    "gallery.img4.desc": "Low-drag turbines optimized for low-intensity wind profiles.",

    // Map Page
    "map.title": "Interactive Global Presence",
    "map.subtitle": "Explore the geolocalisation of our head offices and environmental research centers.",
    "map.info.select": "Select an office on the map to display contact details.",
    "map.hq.latam": "LATAM HQ - Potosí, Bolivia",
    "map.hq.europe": "Europe HQ - Copenhagen, Denmark",
    "map.hq.na": "North America HQ - San Francisco, USA",

    // Form Page
    "form.title": "Green Initiatives Registry",
    "form.subtitle": "Submit your ecological idea or project to receive funding or engineering advisory.",
    "form.section.new": "New Project Proposal",
    "form.label.title": "Project Title",
    "form.label.desc": "Detailed Description",
    "form.label.category": "Technology Category",
    "form.label.budget": "Estimated Budget ($ USD)",
    "form.label.name": "Contact Name",
    "form.label.email": "Contact Email",
    "form.cat.energy": "Renewable Energy",
    "form.cat.water": "Water Conservation",
    "form.cat.waste": "Circular Economy",
    "form.cat.reforest": "Reforestation / Agriculture",
    "form.list.title": "Active Registered Proposals",
    "form.list.empty": "No proposals registered yet. Be the first to apply your initiative!",
    "form.success": "Project proposal registered successfully!",

    // API Page
    "api.title": "R&D Weather Stations (API Integration)",
    "api.subtitle": "Real-time metrics queried from external servers via Open-Meteo API for our environmental monitoring hubs.",
    "api.wind": "Wind speed",
    "api.temp": "Temperature",
    "api.code": "Sky condition",
    "api.load": "Loading real-time weather data...",
    "api.error": "Could not fetch data from external climate service. Please try again later.",
    "api.lastUpdate": "External last update",

    // Settings Page
    "settings.title": "Style & Accessibility Panel",
    "settings.subtitle": "Configure the visual layouts, languages, and typography choices for the whole portal.",
    "settings.section.lang": "Language Selection",
    "settings.section.theme": "Color Combination (Theme)",
    "settings.section.font": "Font Family Option",
    "settings.section.size": "Font Size Scale",
    "settings.theme.emerald": "Minimalist Indigo (Indigo & Slate)",
    "settings.theme.ocean": "Minimalist Sky (Sky Blue & Zinc)",
    "settings.theme.solar": "Minimalist Amber (Amber & Stone)",
    "settings.size.sm": "Small (14px)",
    "settings.size.md": "Medium (15px)",
    "settings.size.lg": "Normal (16px) - Default",
    "settings.size.xl": "Large (18px)",
    "settings.size.xxl": "Extra Large (20px)",

    // Extra/Calculator Page
    "extra.title": "Ecological Footprint Calculator",
    "extra.subtitle": "Calculate the estimated impact of your daily habits and see its equivalence in forest planting.",
    "extra.q1": "How long is your average daily shower (minutes)?",
    "extra.q2": "What is your primary method of daily transit?",
    "extra.q2.car": "Petrol / Diesel Automobile",
    "extra.q2.electric": "Electric / Hybrid Vehicle",
    "extra.q2.public": "Public Transport (Metro/Bus)",
    "extra.q2.active": "Bicycle / Walking",
    "extra.q3": "How much meat or animal-based product do you consume?",
    "extra.q3.high": "High daily intake",
    "extra.q3.mid": "Moderate intake",
    "extra.q3.low": "Vegetarian / Vegan",
    "extra.q4": "Do you regularly recycle your household waste?",
    "extra.q4.yes": "Yes, almost everything",
    "extra.q4.no": "I rarely recycle",
    "extra.results": "Your Estimated Results",
    "extra.carbon": "Estimated annual carbon footprint",
    "extra.equivalent": "Tree planting equivalence",
    "extra.equivalent.desc": "Native trees you need to plant to offset your emissions this year.",
    "extra.advice": "EcoSphere Recommendation"
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("eco_language");
    return (saved as Language) || "es";
  });

  const [font, setFont] = useState<FontType>(() => {
    const saved = localStorage.getItem("eco_font");
    return (saved as FontType) || "sans";
  });

  const [size, setSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem("eco_size");
    return (saved as FontSize) || "lg";
  });

  const [theme, setTheme] = useState<ThemeColor>(() => {
    const saved = localStorage.getItem("eco_theme");
    return (saved as ThemeColor) || "emerald";
  });

  const [proposals, setProposals] = useState<ProjectProposal[]>(() => {
    const saved = localStorage.getItem("eco_proposals");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    // Seed database of proposals with beautiful initial data
    return [
      {
        id: "prop-1",
        title: "Micro-Red Solar Escuela Rural",
        description: "Instalación de paneles de 5kWp en escuela rural para asegurar conectividad e iluminación limpia.",
        category: "Renewable Energy",
        budget: 12500,
        contactName: "Sofia Henríquez",
        contactEmail: "sofia.h@gmail.com",
        date: "2026-06-15"
      },
      {
        id: "prop-2",
        title: "Captador Niebla Desierto",
        description: "Mallas de recolección de agua de camanchaca con microfiltros inteligentes para riego agrario.",
        category: "Water Conservation",
        budget: 8900,
        contactName: "Andrés Delgado",
        contactEmail: "andres.d@outlook.com",
        date: "2026-07-01"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("eco_language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("eco_font", font);
  }, [font]);

  useEffect(() => {
    localStorage.setItem("eco_size", size);
  }, [size]);

  useEffect(() => {
    localStorage.setItem("eco_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("eco_proposals", JSON.stringify(proposals));
  }, [proposals]);

  const addProposal = (newProp: Omit<ProjectProposal, "id" | "date">) => {
    const proposal: ProjectProposal = {
      ...newProp,
      id: "prop-" + Date.now(),
      date: new Date().toISOString().split("T")[0]
    };
    setProposals(prev => [proposal, ...prev]);
  };

  const t = (key: string): string => {
    const translationSet = translations[language];
    if (translationSet && translationSet[key]) {
      return translationSet[key];
    }
    return key;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        font,
        setFont,
        size,
        setSize,
        theme,
        setTheme,
        proposals,
        addProposal,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
