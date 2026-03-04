import { TextField, Button, Stack } from "@mui/material"
import { useState } from "react"

interface SearchFormProps {
  onSearch: (location: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [location, setLocation] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(location)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2}>
        <TextField
          placeholder="Enter address"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          fullWidth
          size="medium"
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
        >
          Search
        </Button>
      </Stack>
    </form>
  )
}