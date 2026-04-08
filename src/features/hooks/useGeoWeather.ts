import { useEffect, useState } from "react"
import type {
  TCoordinates,
  TGeoWeatherResult,
} from "../types/geo"

import { useWeatherByCoords, useForecast } from "./useWeather"
import { weatherService } from "../../api/service"

const DEFAULT_CITY: TCoordinates & { name: string } = {
  name: "London",
  lat: 51.5074,
  lon: -0.1278,
}

export const useGeoWeather = (): TGeoWeatherResult => {
  const [coords, setCoords] = useState<TCoordinates | null>(null)
  const [manualCoords, setManualCoords] = useState<TCoordinates | null>(null)
  const [cityName, setCityName] = useState<string>(DEFAULT_CITY.name)
  const [geoError, setGeoError] = useState<string | null>(null)
  const [geoLoading, setGeoLoading] = useState<boolean>(false)

  const activeCoords = manualCoords ?? coords

  // INIT
  useEffect(() => {
    setCoords(DEFAULT_CITY)
  }, [])

  // DATA
  const weatherQuery = useWeatherByCoords(
    activeCoords?.lat ?? null,
    activeCoords?.lon ?? null
  )

  const forecastQuery = useForecast(
    activeCoords?.lat ?? null,
    activeCoords?.lon ?? null
  )

  // 👉 теперь можно брать status
  const status = weatherQuery.status
  const fetchStatus = weatherQuery.fetchStatus

  // ACTIONS
  const getLocation = () => {
    setGeoError(null)
    setManualCoords(null)
    setGeoLoading(true)

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude
        const lon = pos.coords.longitude

        setCoords({ lat, lon })

        try {
          const res = await weatherService.geo.reverse(lat, lon)
          const city = res.data[0]
          setCityName(city?.name ?? "Your location")
        } catch {
          setCityName("Your location")
        }

        setGeoLoading(false)
      },
      (err: GeolocationPositionError) => {
        setGeoError(err.message)
        setCoords(DEFAULT_CITY)
        setCityName(DEFAULT_CITY.name)
        setGeoLoading(false)
      }
    )
  }

  const setCity = (lat: number, lon: number, name: string) => {
    setManualCoords({ lat, lon })
    setCityName(name)
  }

  const isFetching = fetchStatus === 'fetching' || geoLoading

  const isError =
    status === 'error' &&
    fetchStatus !== 'fetching' &&
    !weatherQuery.data

  const error =
    geoError ??
    (weatherQuery.error as Error | null)?.message ??
    null

  return {
    cityName,
    setCity,
    weather: weatherQuery.data,
    forecast: forecastQuery.data,
    isFetching,
    isError,
    error,
    refetchGeo: getLocation,
  }
}