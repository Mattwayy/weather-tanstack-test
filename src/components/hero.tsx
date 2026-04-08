import { Container, Box, Typography, Button, Paper } from "@mui/material"
import { useGeoWeather } from "../features/hooks/useGeoWeather"
import { useWeatherStore } from "../store/weatherStore" 
import { CitySearch } from "./citySearch"
import { WeatherSkeleton } from "./cards"
import {useEffect } from 'react'

const Hero = () => {
  const {
    cityName,
    isFetching,
    weather,
    forecast,
    isError,
    error,
    refetchGeo,
    setCity,
  } = useGeoWeather()
  const { setSelectedCity } = useWeatherStore() 
  const getLocalStorageData = () => {
    const rawData = localStorage.getItem('weather-storage')
    if(!rawData) {
      return 
    }
    try {
      const parsedData = JSON.parse(rawData)
      return parsedData?.state?.selectedCity
    } catch {
      console.log('no data')
    }
  }

 
  useEffect(() => {
    const savedCity = getLocalStorageData()
    console.log(`${savedCity?.lat} ${savedCity?.lon}`)
    if (savedCity?.lat && savedCity?.lon) {
      setCity(savedCity.lat, savedCity.lon, savedCity.name)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  
  return (
    <Container maxWidth="sm">
      <Box display="flex" flexDirection="column" gap={2} mt={4}>
        <CitySearch
          onSelect={(city) => {
            setCity(city.lat, city.lon, city.name)
            setSelectedCity(city) 
          }}
        />
        <Button variant="contained" onClick={refetchGeo}>
          use my geolocation
        </Button>
        {isFetching && <WeatherSkeleton />}

        {isError && (
          <Typography color="error">
            {error }
          </Typography>
        )}

        {!isFetching && weather && (
          <Paper sx={{ p: 2 }}>
            <Typography variant="h5">{cityName}</Typography>
            <Typography variant="h3">{weather.temp}°C</Typography>
            <Typography>{weather.description}</Typography>
          </Paper>
        )}
        {!isFetching && forecast && (
          <Box display="flex" gap={1} overflow="auto">
            {forecast.slice(0, 5).map((item, i) => (
              <Paper key={i} sx={{ p: 1, minWidth: 80 }}>
                <Typography variant="body2">
                  {item.time}
                </Typography>
                <Typography>{item.temp}°C</Typography>
              </Paper>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  )
}

export default Hero