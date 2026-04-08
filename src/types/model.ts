export interface CurrentWeather {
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

export interface ForecastDay {
  time: string
  temp: number
  description: string
  icon: string
}
export interface CityOption {
  id: string
  name: string
  country: string
  state?: string
  lat: number
  lon: number
  label: string
}