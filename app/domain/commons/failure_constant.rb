class Commons::FailureConstant < RuntimeError
  attr_reader :key, :extras

  def initialize(key:, extras: nil)
    super()
    @key = key
    @extras = extras
  end

  class RecordNotFound < ::Commons::FailureConstant
    def initialize(extras: nil)
      super(key: :record_not_found, extras: extras)
    end
  end

  class RecordInvalid < ::Commons::FailureConstant
    def initialize(extras: nil)
      super(key: :record_invalid, extras: extras)
    end
  end

  class InvalidParameter < ::Commons::FailureConstant
    def initialize(extras: nil)
      super(key: :invalid_parameter, extras: extras)
    end
  end

  class GeocoderError < ::Commons::FailureConstant
    def initialize(extras: nil)
      super(key: :invalid_location, extras: extras)
    end
  end
end
