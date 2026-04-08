interface WeatherMain { 
  temp: number 
  feels_like: number 
  humidity: number 
  pressure: number 
}
 interface WeatherDescription { 
  id: number 
  main: string 
  description: 
  string 
  icon: string 
} 
interface Wind { 
  speed: number 
  deg: number 
} 

export interface WeatherResponse {
  name: string
  weather: WeatherDescription[]
  main: WeatherMain
  wind: Wind
  sys: {
    country: string
  }
  dt: number
}
export interface ForecastItem { 
  dt: number 
  dt_txt: string 
  main: WeatherMain 
  weather: WeatherDescription[] 
}

export interface ForecastResponse {
  city: {
    name: string
    country: string
  }
  list: ForecastItem[]
}


export interface GeoRequest {
  name: string
  local_names?: Record<string, string>
  lat: number
  lon: number
  country: string
  state?: string
}