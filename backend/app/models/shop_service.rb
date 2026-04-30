class ShopService < ApplicationRecord
	has_many :appointments, foreign_key: :service_id, inverse_of: :service, dependent: :restrict_with_exception

	validates :name, :duration_minutes, :price_cents, presence: true
	validates :duration_minutes, :price_cents, numericality: { greater_than: 0 }

	scope :active, -> { where(active: true) }
end
