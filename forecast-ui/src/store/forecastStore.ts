import { create } from "zustand"
import type { ForecastResponse } from "../types/forecast"

interface ForecastState {
  data: ForecastResponse | null
  loading: boolean
  error: string | null

  setData: (data: ForecastResponse | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useForecastStore = create<ForecastState>((set) => ({
  data: null,
  loading: false,
  error: null,

  setData: (data) => set({ data }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  reset: () =>
    set({
      data: null,
      loading: false,
      error: null
    })
}))
