import { api } from "./api"
import type { ForecastResponse } from "../types/forecast"

export const fetchWeather = async (
  location: string
): Promise<ForecastResponse> => {
  const res = await api.get("/forecasts/search", {
    params: { search: location }
  })

  return res.data
}
