class LocationManagement::AppServices::CheckLocation
  include Dry::Monads[:result]

  DEFAULT_LOCATION = 'Hyderabad, Telangana, India'.freeze

  def call(params)
    location = params[:search].presence || DEFAULT_LOCATION

    results = Geocoder.search(location)

    Rails.logger.info("[LocationService] Results count: #{results.inspect}")

    return Failure(
      ::Commons::FailureConstant::GeocoderError.new(extras: 'Location invalid/empty')
    ) if results.blank?

    result = pick_best_result(results)

    return Failure(
      ::Commons::FailureConstant::GeocoderError.new(extras: 'Valid location not found')
    ) unless result

    Success(format_location(result.data))
  end

  private

  def pick_best_result(results)
    results.find do |r|
      data = r.data || {}
      address = data['address'] || {}

      address['city'] ||
        address['town'] ||
        address['village']
    end
  end

  def format_location(loc)
    address = loc['address'] || {}

    city =
      address['city'] ||
      address['town'] ||
      address['village']

    Location.new(
      name: city || loc['name'],
      address: loc['display_name'],
      latitude: loc['lat'].to_f,
      longitude: loc['lon'].to_f,
      country: address['country_code']&.upcase,
      city: city,
      state: address['state'],
      zip_code: address['postcode'] || ''
    )
  end
end
