import { Box, Container, Typography, Paper } from "@mui/material"
import SearchForm from "../components/SearchForm"
import { useNavigate } from "react-router-dom"

export default function Home() {
  const navigate = useNavigate()

  const handleSearch = (city: string) => {
    navigate(`/forecast?search=${city}`)
  }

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
        <Paper
          elevation={8}
          sx={{
            p: 5,
            borderRadius: 4,
            textAlign: "center",
            backdropFilter: "blur(6px)"
          }}
        >
          <Typography
            variant="h3"
            fontWeight={700}
            gutterBottom
          >
            Weather Forecast
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Enter a city or address to get the latest weather
          </Typography>

          <SearchForm onSearch={handleSearch} />
        </Paper>
      </Container>
    </Box>
  )
}
