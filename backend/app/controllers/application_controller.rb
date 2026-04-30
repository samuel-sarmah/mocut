class ApplicationController < ActionController::API
	before_action :authenticate_user!

	private

	attr_reader :current_user

	def authenticate_user!
		token = bearer_token
		return render_unauthorized if token.blank?

		@current_user = User.find_signed!(token, purpose: :api_auth)
		render_unauthorized unless @current_user.active?
	rescue ActiveSupport::MessageVerifier::InvalidSignature
		render_unauthorized
	end

	def require_owner!
		return if current_user&.owner?

		render_forbidden
	end

	def require_owner_or_barber!
		return if current_user&.owner? || current_user&.barber?

		render_forbidden
	end

	def bearer_token
		request.authorization.to_s.sub(/^Bearer\s+/i, "").presence
	end

	def render_unauthorized
		render json: { error: "Unauthorized" }, status: :unauthorized
	end

	def render_forbidden
		render json: { error: "Forbidden" }, status: :forbidden
	end
end
