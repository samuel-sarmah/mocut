class Api::V1::ShopServicesController < ApplicationController
  skip_before_action :authenticate_user!, only: [:index]
  before_action :require_owner!, only: [:create]

  def index
    services = ShopService.active.order(:name)
    render json: services.as_json(only: [:id, :name, :duration_minutes, :price_cents, :description])
  end

  def create
    service = ShopService.new(shop_service_params)

    if service.save
      render json: service.as_json(only: [:id, :name, :duration_minutes, :price_cents, :active, :description]), status: :created
    else
      render json: { errors: service.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def shop_service_params
    params.require(:shop_service).permit(:name, :duration_minutes, :price_cents, :active, :description)
  end
end
