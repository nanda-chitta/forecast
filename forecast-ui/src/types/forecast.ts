export interface ForecastData {
  load: boolean
  temperature: number
  temperature_min: number
  temperature_max: number
  pressure: number
  humidity: number
  wind_speed: number
  type: string
  description: string
  city: string
  iconUrl: string
  sunrise: string
  sunset: string
}

export interface ForecastResponse {
  status: number
  data: ForecastData
  meta: {
    from_cache: boolean
  }
}