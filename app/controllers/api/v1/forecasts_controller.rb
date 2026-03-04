class Api::V1::ForecastsController < Api::V1::BaseController
  before_action :load_services

  def search
    result = @check_location.call(params)

    unless result.success?
      return exception(
        result: result,
        log: '[Api][V1][forecasts_controller] #search location error:'
      )
    end

    location = result.value!
    cache_key = cache_key_for(location)

    Rails.logger.info("Cache key: #{cache_key}")

    cached_data = Rails.cache.read(cache_key)

    if cached_data.present?
      Rails.logger.info(
        "[Api][V1][forecasts_controller] cache hit | key=#{cache_key}"
      )

      return render_success(
        status_code: 200,
        data: cached_data,
        meta: { from_cache: true }
      )
    end

    forecast_result = @forecast_service.call(data: forecast_query(location))

    unless forecast_result.success?
      return render_error(
        status_code: 400,
        error_code: :bad_request,
        error_msg: forecast_result.failure
      )
    end

    data = serialize(forecast_result.value!)

    Rails.cache.write(cache_key, data, expires_in: 30.minutes)

    Rails.logger.info(
      "[Api][V1][forecasts_controller] cache miss | stored | key=#{cache_key}"
    )

    render_success(
      status_code: 200,
      data: data,
      meta: { from_cache: false }
    )
  end

  private

  def load_services
    @check_location = AppContainer['location_management.app_services.check_location']
    @forecast_service = AppContainer['forecast_management.app_services.forecast_service']
  end

  def cache_key_for(location)
    zip_or_city = location.city.presence || location.zip_code
    "forecast/#{location.country}/#{zip_or_city.to_s.parameterize}"
  end

  def forecast_query(location)
    { term: params[:search].presence || location.city }
  end
end
