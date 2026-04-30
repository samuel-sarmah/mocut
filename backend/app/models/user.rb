class User < ApplicationRecord
	has_secure_password

	enum :role, { owner: 0, barber: 1 }, default: :barber

	has_many :appointments_as_barber, class_name: "Appointment", foreign_key: :barber_id, inverse_of: :barber, dependent: :restrict_with_exception
	has_many :audit_logs, foreign_key: :actor_id, inverse_of: :actor, dependent: :restrict_with_exception

	validates :first_name, :last_name, :email, presence: true
	validates :email, uniqueness: true

	before_validation :normalize_email

	def full_name
		"#{first_name} #{last_name}".strip
	end

	private

	def normalize_email
		self.email = email.to_s.downcase
	end
end
