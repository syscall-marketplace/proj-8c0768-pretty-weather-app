// Core weather data types shared across all components

export type WeatherCondition =
  | 'clear'
  | 'clouds'
  | 'rain'
  | 'drizzle'
  | 'thunderstorm'
  | 'snow'
  | 'mist'
  | 'fog'
  | 'haze'
  | 'unknown';

export interface Coordinates {
  lat: number;
  lon: number;
}

export interface CurrentWeather {
  cityName: string;
  country: string;
  coordinates: Coordinates;
  temperature: number;        // Celsius
  feelsLike: number;          // Celsius
  humidity: number;           // percent 0-100
  windSpeed: number;          // m/s
  windDeg: number;            // degrees 0-360
  visibility: number;         // metres
  pressure: number;           // hPa
  condition: WeatherCondition;
  conditionDescription: string;
  conditionIcon: string;      // OpenWeatherMap icon code e.g. "01d"
  sunrise: number;            // Unix timestamp
  sunset: number;             // Unix timestamp
  timezone: number;           // UTC offset seconds
  fetchedAt: number;          // Unix timestamp
}

export interface ForecastItem {
  dt: number;                 // Unix timestamp
  temperature: number;        // Celsius
  tempMin: number;            // Celsius
  tempMax: number;            // Celsius
  humidity: number;
  windSpeed: number;
  condition: WeatherCondition;
  conditionDescription: string;
  conditionIcon: string;
  pop: number;                // Probability of precipitation 0-1
}

export interface DailyForecast {
  date: string;               // ISO date string "YYYY-MM-DD"
  tempMin: number;
  tempMax: number;
  condition: WeatherCondition;
  conditionDescription: string;
  conditionIcon: string;
  pop: number;                // max pop for the day
  items: ForecastItem[];      // all 3-hour slots for the day
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: ForecastItem[];     // next 24h in 3h steps (8 items)
  daily: DailyForecast[];     // next 5 days
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AppState {
  weatherData: WeatherData | null;
  loadingState: LoadingState;
  error: string | null;
  searchQuery: string;
  unit: 'metric' | 'imperial';
}

// Theme derived from current weather + time of day
export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';

export interface WeatherTheme {
  condition: WeatherCondition;
  timeOfDay: TimeOfDay;
  gradientFrom: string;  // CSS color
  gradientTo: string;    // CSS color
  gradientMid?: string;  // optional middle stop
  textColor: string;     // 'light' | 'dark' for contrast
  accentColor: string;   // CSS color for highlights
}
