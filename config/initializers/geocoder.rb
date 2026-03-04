Geocoder.configure(
  timeout: 5,
  lookup: :nominatim,
  units: :km,
  http_headers: {
    "User-Agent" => "Rails Weather Forecast App"
  }
)