import weatherClient from "./client";
import type {
  GeoRequest,
  WeatherResponse,
  ForecastResponse,
} from "../types/api";

export const weatherService = {
  geo: {
    search: (cityName: string, limit = 5) =>
      weatherClient.get<GeoRequest[]>("/geo/1.0/direct", {
        params: { q: cityName, limit },
      }),

    reverse: (lat: number, lon: number, limit = 1) =>
      weatherClient.get<GeoRequest[]>("/geo/1.0/reverse", {
        params: { lat, lon, limit },
      }),
  },

  weather: {
    byCityName: (cityName: string) =>
      weatherClient.get<WeatherResponse>("/data/2.5/weather", {
        params: { q: cityName },
      }),

    byCoordinates: (lat: number, lon: number) =>
      weatherClient.get<WeatherResponse>("/data/2.5/weather", {
        params: { lat, lon },
      }),

    forecast: (lat: number, lon: number) =>
      weatherClient.get<ForecastResponse>("/data/2.5/forecast", {
        params: { lat, lon },
      }),
  },
};
