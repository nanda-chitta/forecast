import { useRef } from "react"
import { useForecastStore } from "../store/forecastStore"
import { fetchWeather } from "../services/forecastApi"

export function useForecast() {
  const { data, loading, error, setData, setLoading, setError } =
    useForecastStore()

  // Prevent race conditions
  const requestIdRef = useRef(0)

  const loadForecast = async (location: string) => {
    if (!location.trim()) return

    const requestId = ++requestIdRef.current

    try {
      setLoading(true)
      setError(null)
      setData(null)

      const res = await fetchWeather(location)

      if (requestId !== requestIdRef.current) return

      setData(res)
    } catch (err: any) {
      if (requestId !== requestIdRef.current) return

      if (err?.response?.status === 404) {
        setError("Location not found")
      } else {
        setError("Failed to fetch weather data")
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false)
      }
    }
  }

  return {
    data,
    loading,
    error,
    loadForecast
  }
}
