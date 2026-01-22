
export enum SeverityLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface AnalysisResult {
  language: string;
  crop_name: string;
  disease_name: string;
  severity_level: SeverityLevel;
  risk_percentage: string;
  weather_factor: string;
  cause: string;
  natural_treatment: string;
  fertilizer_solution: string;
  chemical_solution: string;
  voice_response: boolean;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  condition: string;
  location: string;
}

export interface AppState {
  image: string | null;
  analysis: AnalysisResult | null;
  isAnalyzing: boolean;
  weather: WeatherData | null;
  error: string | null;
}
