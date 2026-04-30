 class Api::V1::AuthController < ApplicationController
  skip_before_action :authenticate_user!, only: [:login]

  def login
    user = User.find_by(email: params[:email].to_s.downcase)

    unless user&.authenticate(params[:password]) && user.active?
      return render json: { error: "Invalid credentials" }, status: :unauthorized
    end

    token = user.signed_id(purpose: :api_auth, expires_in: 12.hours)

    render json: {
      token: token,
      user: {
        id: user.id,
        role: user.role,
        first_name: user.first_name,
        last_name: user.last_name
      }
    }
  end
end
