export type TGeo = {
  location: string
}

export type TWeather = {
  lat: number
  lon: number
}
export type TWeatherUnits = "metric" | "imperial"

export interface IWeatherStore {
  status: "idle" | "loading" | "success" | "error"
  weather: TWeather | null

}

export interface ICityOption {
  id: string
  name: string
  country: string
  state?: string
  lat: number
  lon: number
  label: string
}

