  import type {
    WeatherResponse,
    ForecastResponse
      } from "../types/api"

  import type {
    CurrentWeather,
    ForecastDay
      } from "../types/model"

  export const transformWeather = (
    data: WeatherResponse
  ): CurrentWeather => ({
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    windSpeed: data.wind.speed,
    cityName: data.name,
    country: data.sys.country
  })

  export const transformForecast = (
    data: ForecastResponse
  ): ForecastDay[] =>
    data.list.map(item => ({
      time: item.dt_txt,
      temp: item.main.temp,
      description: item.weather[0].description,
      icon: item.weather[0].icon
    }))