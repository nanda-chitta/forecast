import { Chip } from "@mui/material"

interface Props {
  fromCache: boolean
}

export default function CacheIndicator({ fromCache }: Props) {
  return (
    <Chip
      label={fromCache ? "From Cache" : "Live Data"}
      color={fromCache ? "success" : "primary"}
    />
  )
}
