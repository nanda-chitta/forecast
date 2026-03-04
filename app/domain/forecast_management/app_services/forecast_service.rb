class ForecastManagement::AppServices::ForecastService
  include Dry::Monads[:result, :do]

  def initialize
    @service = AppContainer['forecast_management.services.forecast_service']
  end

  def call(data:)
    result = yield @service.forecast(data)
    Success(result)
  end
end
