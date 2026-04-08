import axios from 'axios'

const baseURL = import.meta.env.VITE_WEATHER_BASE_URL

const weatherClient = axios.create({
    baseURL,
    timeout: 10000
})

weatherClient.interceptors.request.use(config => {
    config.params = {
        ...config.params,
        appid: import.meta.env.VITE_WEATHER_API_KEY,
        units: 'metric'
    }
    const fullURL = baseURL + config.url
    console.log('[axios-request]', config.method?.toUpperCase(), fullURL, config.params)
    return config
})

weatherClient.interceptors.response.use(
  response => {
    console.log('[axios-response]', response.status, response.data)
    return response
  },
  error => {
    console.error('[axios-error]', error.message, error.response?.status, error.response?.data)
    return Promise.reject(error)
  }
)

export default weatherClient