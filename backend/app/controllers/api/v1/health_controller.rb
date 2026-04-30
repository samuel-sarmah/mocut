class Api::V1::HealthController < ApplicationController
  skip_before_action :authenticate_user!, only: [:index]

  def index
    render json: { status: "ok", now: Time.current.iso8601 }
  end
end
