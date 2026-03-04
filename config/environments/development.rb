require "active_support/core_ext/integer/time"

Rails.application.configure do
  # Reload code on every request (development default)
  config.enable_reloading = true

  # Do not eager load code on boot
  config.eager_load = false

  # Show full error reports
  config.consider_all_requests_local = true

  # Enable server timing in browser devtools
  config.server_timing = true

  # Redis cache store
  config.cache_store = :redis_cache_store, {
    url: ENV.fetch('REDIS_URL', 'redis://localhost:6379/1'),
    reconnect_attempts: 2,
    error_handler: -> (method:, returning:, exception:) {
      Rails.logger.error(
        "Redis cache error during #{method}. Returning #{returning.inspect}. Error: #{exception.class} #{exception.message}"
      )
    }
  }

  # Enable caching in development
  config.action_controller.perform_caching = true

  # Static file caching
  config.public_file_server.headers = {
    "Cache-Control" => "public, max-age=#{2.days.to_i}"
  }

  # Store uploaded files locally
  config.active_storage.service = :local

  # Mailer settings
  config.action_mailer.raise_delivery_errors = false
  config.action_mailer.perform_caching = false
  config.action_mailer.default_url_options = { host: "localhost", port: 3000 }

  # Print deprecation warnings
  config.active_support.deprecation = :log

  # Raise error if migrations are pending
  config.active_record.migration_error = :page_load

  # Highlight query source code
  config.active_record.verbose_query_logs = true

  # Add runtime tags to SQL logs
  config.active_record.query_log_tags_enabled = true

  # Log job enqueue location
  config.active_job.verbose_enqueue_logs = true

  # Log redirect source
  config.action_dispatch.verbose_redirect_logs = true

  # Annotate rendered views
  config.action_view.annotate_rendered_view_with_filenames = true

  # Raise error if before_action references missing action
  config.action_controller.raise_on_missing_callback_actions = true

  # Optional strict i18n checking
  # config.i18n.raise_on_missing_translations = true
end
