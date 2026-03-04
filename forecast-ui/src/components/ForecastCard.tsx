import { Card, CardContent, Typography, Box, Avatar } from "@mui/material"
import type { ForecastData } from "../types/forecast"

interface ForecastCardProps {
  forecast: ForecastData
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <Card
      sx={{
        width: "100%",
        mt: 4,
        borderRadius: 4,
        boxShadow: 4,
        p: 2
      }}
    >
      <CardContent>

        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 2
          }}
        >
          <Avatar
            src={forecast.iconUrl}
            sx={{
              width: 72,
              height: 72,
              bgcolor: "transparent"
            }}
          />

          <Box>
            <Typography variant="h5" fontWeight={600}>
              {forecast.city}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {forecast.description}
            </Typography>
          </Box>
        </Box>

        {/* Temperature */}
        <Box sx={{ textAlign: "center", my: 3 }}>
          <Typography
            variant="h2"
            fontWeight={700}
          >
            {forecast.temperature}°C
          </Typography>
        </Box>

        {/* Weather Details */}
        <Box
          sx={{
            alignItems: "center",
            px: 5,
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 3,
            justifyItems: "center"
          }}
        >

          <Detail label="Min Temp" value={`${forecast.temperature_min}°C`} />

          <Detail label="Max Temp" value={`${forecast.temperature_max}°C`} />

          <Detail label="Humidity" value={`${forecast.humidity}%`} />

          <Detail label="Wind Speed" value={`${forecast.wind_speed} m/s`} />

          <Detail label="Sunrise" value={forecast.sunrise} />

          <Detail label="Sunset" value={forecast.sunset} />

        </Box>

      </CardContent>
    </Card>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography
        variant="body2"
        color="text.secondary"
      >
        {label}
      </Typography>

      <Typography fontWeight={600}>
        {value}
      </Typography>
    </Box>
  )
}