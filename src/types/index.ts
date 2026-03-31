export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location?: string;
  isNext: boolean;
}

export interface WeatherData {
  temp: number;
  feelsLike: number;
  high: number;
  low: number;
  condition: "sunny" | "cloudy" | "rainy" | "snowy";
  precipChance: number;
  humidity: number;
  tip: string;
  icon: string;
}

export interface ForecastDay {
  date: string;
  day: string;
  high: number;
  low: number;
  condition: "sunny" | "cloudy" | "rainy" | "snowy";
  precipChance: number;
}

export interface WeatherResponse {
  today: WeatherData;
  forecast: ForecastDay[];
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  category: string;
}

export interface BriefingData {
  briefing: string;
  events: CalendarEvent[];
  weather: WeatherData | null;
  news: NewsItem[];
  generatedAt: string;
}
