Location = Data.define(
  :name,
  :address,
  :latitude,
  :longitude,
  :country,
  :city,
  :state,
  :zip_code
) do
  def coordinates
    "#{latitude},#{longitude}"
  end

  def full_address
    [ address, city, state, zip_code, country ].compact.join(', ')
  end
end
