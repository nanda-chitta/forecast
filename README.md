# 🌤 Forecast App

A **Weather Forecast application** built with **Ruby on Rails 8 (API)**
and **React + TypeScript UI**.\
The application retrieves weather data from external APIs, caches
responses using Redis, and displays the forecast in a modern UI.

------------------------------------------------------------------------

# 🚀 Tech Stack

## Backend

-   Ruby **3.4.1**
-   Rails **8.1**
-   Redis (caching)
-   Faraday (HTTP client)
-   Geocoder
-   Dry-rb (service objects)
-   ActiveModelSerializers
-   Rack CORS

## Frontend

-   React
-   TypeScript
-   Vite
-   Material UI

------------------------------------------------------------------------

# 🧰 System Dependencies

Make sure the following are installed:

-   Ruby **3.4.1**
-   Node.js **18+**
-   npm or yarn
-   Redis
-   Bundler

Check versions:

    ruby -v
    node -v
    npm -v
    redis-server --version

------------------------------------------------------------------------

# 📁 Project Structure

    forecast-app
    ├── forecast-api          # Rails 8 API
    │   ├── app
    │   ├── config
    │   ├── bin
    │   └── ...
    │
    ├── forecast-ui           # React + Vite frontend
    │   ├── src
    │   ├── package.json
    │   └── ...
    │
    ├── bin
    │   └── setup
    │
    └── README.md

------------------------------------------------------------------------

# ⚙️ Configuration

Environment variables are stored in:

    config/application.yml

An example file is provided:

    config/application.yml.example

Example configuration:

``` yaml
WEATHER_API_KEY: your_api_key_here
REDIS_URL: redis://localhost:6379/0
DEV_DOMAIN: http://localhost:4000
PROD_DOMAIN: https://example.com
```

During setup the example file will automatically be copied.

------------------------------------------------------------------------

# 🛠 Setup

Clone the repository:

    git clone <repository-url>
    cd forecast-app

Run the setup script:

    bin/setup

This script will automatically:

-   Install Ruby gems
-   Install frontend dependencies
-   Copy environment configuration
-   Clear logs and temporary files
-   Start the development server

------------------------------------------------------------------------

# ▶️ Running the Application

Start the development environment:

    bin/dev

The services will run on:

    Rails API → http://localhost:3000
    React UI → http://localhost:4000

------------------------------------------------------------------------

# 🌍 API Endpoint

Weather forecast endpoint:

    GET /api/v1/forecasts/search

Example request:

    http://localhost:3000/api/v1/forecasts/search?search=500032

Example response:

``` json
{
  "data": {
    "city": "Hyderabad",
    "temperature": 33.1,
    "temperature_min": 30.0,
    "temperature_max": 35.0,
    "humidity": 40,
    "wind_speed": 3.5,
    "sunrise": "06:20 AM",
    "sunset": "06:35 PM"
  },
  "meta": {
    "from_cache": true
  }
}
```

------------------------------------------------------------------------

# ⚡ Caching

Weather responses are cached using **Redis** to reduce external API
calls and improve performance.

Cache behavior:

-   Cached responses returned quickly
-   Metadata indicates whether the response came from cache

Example:

``` json
{
  "meta": {
    "from_cache": true
  }
}
```

------------------------------------------------------------------------

# 🧪 Running Tests

Backend tests:

    bundle exec rspec

Frontend tests (if configured):

    cd forecast-ui
    npm test

------------------------------------------------------------------------

# 🔍 Code Quality

Run RuboCop:

    bundle exec rubocop

Security scan:

    bundle exec brakeman

Dependency audit:

    bundle exec bundler-audit

------------------------------------------------------------------------

# 📦 Deployment

The application supports deployment using **Docker and Kamal**.

Example deployment commands:

    kamal setup
    kamal deploy

Environment variables must be configured for production.

------------------------------------------------------------------------

# 🔮 Future Improvements

Possible enhancements:

-   5-day weather forecast
-   Weather icons and animations
-   Location auto-detection
-   Mobile responsive UI improvements
-   API rate limiting
-   Weather alerts

------------------------------------------------------------------------

# 📄 License

This project is licensed under the **MIT License**.

------------------------------------------------------------------------

# 👨‍💻 Author

Developed as part of a **modern full-stack Rails + React weather
forecast application**.
