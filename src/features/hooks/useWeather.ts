import { useQuery } from '@tanstack/react-query'
import { weatherService } from '../../api/service.ts'
import type { 
  CityOption, 
} from "../../types/model.ts"
import { transformWeather, transformForecast } from '../../utils/transform.ts'

export const useCitySearch = (query: string) => {
  return useQuery({
    queryKey: ['citySearch', query],
    queryFn: () => weatherService.geo.search(query),
    enabled: query.length >= 3,
    select: (response): CityOption[] => {
      return response.data.map(city => ({
        id: `${city.lat}_${city.lon}`,
        name: city.name,
        country: city.country,
        state: city.state,
        lat: city.lat,
        lon: city.lon,
        label: `${city.name}, ${city.country}${city.state ? `, ${city.state}` : ''}`,
      }))
    },
   
  })

}


export const useWeatherByCoords = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ['weather', lat, lon],
    queryFn: () => {
      if (lat === null || lon === null) throw new Error('Coordinates are required')
      return weatherService.weather.byCoordinates(lat, lon)
    },
    enabled: lat !== null && lon !== null,
    select: (response) => transformWeather(response.data)
  })
}


export const useForecast = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ['forecast', lat, lon],
    queryFn: () => {
      if (lat === null || lon === null) throw new Error('Coordinates are required')
      return weatherService.weather.forecast(lat, lon)
    },
    enabled: lat !== null && lon !== null,
    select: (response) => transformForecast(response.data),
  })
}