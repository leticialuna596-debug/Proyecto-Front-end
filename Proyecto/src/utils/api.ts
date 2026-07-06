export interface HubWeatherData {
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
  time: string;
}

export interface HubLocation {
  id: string;
  nameKey: string;
  city: string;
  lat: number;
  lon: number;
}

export const HUBS: HubLocation[] = [
  {
    id: "latam",
    nameKey: "map.hq.latam",
    city: "Potosí, Bolivia",
    lat: -19.5836,
    lon: -65.7531,
  },
  {
    id: "europe",
    nameKey: "map.hq.europe",
    city: "Copenhagen, Denmark",
    lat: 55.6761,
    lon: 12.5683,
  },
  {
    id: "na",
    nameKey: "map.hq.na",
    city: "San Francisco, USA",
    lat: 37.7749,
    lon: -122.4194,
  },
];

/**
 * Fetches real-time weather metrics from the Open-Meteo public API
 */
export async function fetchHubWeather(lat: number, lon: number): Promise<HubWeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch weather: ${response.statusText}`);
  }
  
  const data = await response.json();
  const current = data.current_weather;
  
  return {
    temperature: current.temperature,
    windSpeed: current.windspeed,
    weatherCode: current.weathercode,
    isDay: current.is_day === 1,
    time: current.time,
  };
}

/**
 * Maps standard WMO Weather interpretation codes to human readable conditions
 */
export function getWeatherCondition(code: number, lang: "es" | "en"): string {
  const conditions: Record<number, { es: string; en: string }> = {
    0: { es: "Cielo Despejado", en: "Clear Sky" },
    1: { es: "Principalmente Despejado", en: "Mainly Clear" },
    2: { es: "Parcialmente Nublado", en: "Partially Cloudy" },
    3: { es: "Nublado", en: "Overcast" },
    45: { es: "Niebla", en: "Foggy" },
    48: { es: "Niebla Escarchada", en: "Depositing Rime Fog" },
    51: { es: "Llovizna Ligera", en: "Light Drizzle" },
    53: { es: "Llovizna Moderada", en: "Moderate Drizzle" },
    55: { es: "Llovizna Densa", en: "Dense Drizzle" },
    61: { es: "Lluvia Ligera", en: "Slight Rain" },
    63: { es: "Lluvia Moderada", en: "Moderate Rain" },
    65: { es: "Lluvia Fuerte", en: "Heavy Rain" },
    71: { es: "Nieve Ligera", en: "Slight Snow" },
    73: { es: "Nieve Moderada", en: "Moderate Snow" },
    75: { es: "Nieve Fuerte", en: "Heavy Snow" },
    80: { es: "Chubascos Ligeros", en: "Slight Rain Showers" },
    81: { es: "Chubascos Moderados", en: "Moderate Rain Showers" },
    82: { es: "Chubascos Violentos", en: "Violent Rain Showers" },
    95: { es: "Tormenta Eléctrica", en: "Thunderstorm" },
  };

  return conditions[code]?.[lang] || (lang === "es" ? "Condiciones Variables" : "Variable Conditions");
}
