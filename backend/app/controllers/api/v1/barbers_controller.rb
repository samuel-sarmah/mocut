class Api::V1::BarbersController < ApplicationController
  before_action :require_owner!

  def index
    barbers = User.barber.where(active: true).order(:first_name, :last_name)
    render json: barbers.as_json(only: [:id, :first_name, :last_name])
  end
end
