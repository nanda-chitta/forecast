class ForecastManagement::Services::ForecastService
  include Dry::Monads[:result]

  def forecast(attr)
    response = connection.get('/data/2.5/weather', request_params(attr))

    return Failure(:forecast_api_connection_error) if response.nil?
    return Failure(:invalid_forecast_response) unless response.success?
    return Failure(:empty_forecast_response) if response.body.blank?

    Success(response.body)
  end

  private

  def connection
    Faraday.new(url: base_url) do |faraday|
      faraday.request :json
      faraday.response :json
      faraday.adapter Faraday.default_adapter
    end
  end

  def request_params(attr)
    {
      appid: api_key,
      q: attr[:term],
      units: 'metric'
    }
  end

  def base_url
    ENV.fetch('FORECAST_API_URL')
  end

  def api_key
    ENV.fetch('FORECAST_API_KEY')
  end
end
