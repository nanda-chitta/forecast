class Api::V1::BaseController < ApplicationController
  include HandleResponse
  before_action :force_json_format
  before_action :ensure_json_content_type

  private

  # Force JSON response
  def force_json_format
    request.format = :json
  end

  def ensure_json_content_type
    return if request.get? || request.head? || request.options?
    return if request.content_length.to_i == 0
    return if request.content_mime_type == Mime[:json]

    render_error(
      status_code: 415,
      error_code: :unsupported_media_type,
      error_msg: 'Content-Type must be application/json'
    )
  end
end
