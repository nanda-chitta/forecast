import {useEffect, useRef} from "react"
import { useSearchParams, useNavigate } from "react-router-dom"

import {
  Container,
  CircularProgress,
  Stack,
  Typography,
  Button,
  Box,
  Alert
} from "@mui/material"

import ForecastCard from "../components/ForecastCard"
import { useForecast } from "../hooks/useForecast"

export default function Forecast() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const fetchedRef = useRef(false)

  const { data, loading, error, loadForecast } = useForecast()

  const location = searchParams.get("search") || ""

  useEffect(() => {
    if (!location || fetchedRef.current) return

    fetchedRef.current = true
    loadForecast(location)
  }, [location])

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg,#4facfe,#00f2fe)"
      }}
    >
      <Container maxWidth="sm">

        <Stack spacing={3} alignItems="center">

          {/* Header */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <Typography variant="h5" fontWeight="bold">
              Weather Forecast
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/")}
            >
              Search Again
            </Button>
          </Box>

          {loading && <CircularProgress />}

          {error && (
            <Alert severity="error" sx={{ width: "100%" }}>
              {error}
            </Alert>
          )}

          {data && (
            <>
              {data.meta?.from_cache && (
                <Alert severity="info" sx={{ width: "100%" }}>
                  Data loaded from cache
                </Alert>
              )}

              <ForecastCard forecast={data.data} />
            </>
          )}

        </Stack>

      </Container>
    </Box>
  )
}