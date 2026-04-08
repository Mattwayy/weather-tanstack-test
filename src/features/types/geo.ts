// types/weather.ts
export interface TCoordinates {
  lat: number
  lon: number
}

export interface TCurrentWeather {
  temp: number
  feelsLike: number
  humidity: number
  pressure: number
  description: string
  icon: string
  windSpeed: number
  cityName: string
  country: string
}

export interface TForecastDay {
  time: string
  temp: number
  description: string
  icon: string
}

export interface TGeoWeatherResult {
  cityName: string

  weather: TCurrentWeather | undefined
  forecast: TForecastDay[] | undefined
  isFetching: boolean;
  isError: boolean
  error: string | null
  setCity: (lat: number, lon: number, name: string) => void
  refetchGeo: () => void
}