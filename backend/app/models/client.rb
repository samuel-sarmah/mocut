class Client < ApplicationRecord
	enum :preferred_contact_channel, { email: 0, sms: 1 }, default: :email

	has_many :appointments, dependent: :restrict_with_exception

	validates :first_name, :email, presence: true

	before_validation :normalize_email

	private

	def normalize_email
		self.email = email.to_s.downcase
	end
end
