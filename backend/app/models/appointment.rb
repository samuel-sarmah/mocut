class Appointment < ApplicationRecord
  belongs_to :client
  belongs_to :barber, class_name: "User", inverse_of: :appointments_as_barber
  belongs_to :service, class_name: "ShopService", inverse_of: :appointments

  enum :status, { booked: 0, confirmed: 1, completed: 2, cancelled: 3, no_show: 4 }, default: :booked

  validates :starts_at, :ends_at, presence: true
  validate :ends_at_after_starts_at
  validate :barber_is_available

  scope :for_owner_calendar, -> { includes(:client, :barber, :service).order(starts_at: :asc) }
  scope :for_barber_today, lambda { |barber_id|
    includes(:service, :client)
      .where(barber_id: barber_id, starts_at: Time.zone.now.all_day)
      .order(starts_at: :asc)
  }

  def owner_payload
    {
      id: id,
      status: status,
      starts_at: starts_at,
      ends_at: ends_at,
      notes: notes,
      client: {
        id: client.id,
        first_name: client.first_name,
        last_name: client.last_name,
        email: client.email,
        phone: client.phone
      },
      barber: {
        id: barber.id,
        first_name: barber.first_name,
        last_name: barber.last_name
      },
      service: {
        id: service.id,
        name: service.name,
        duration_minutes: service.duration_minutes,
        price_cents: service.price_cents
      }
    }
  end

  def barber_payload
    {
      id: id,
      status: status,
      starts_at: starts_at,
      ends_at: ends_at,
      client_first_name: client.first_name,
      service_name: service.name
    }
  end

  private

  def ends_at_after_starts_at
    return if starts_at.blank? || ends_at.blank?
    return if ends_at > starts_at

    errors.add(:ends_at, "must be after starts_at")
  end

  def barber_is_available
    return if barber_id.blank? || starts_at.blank? || ends_at.blank?

    overlapping_appointments = self.class
      .where(barber_id: barber_id)
      .where.not(id: id)
      .where("starts_at < ? AND ends_at > ?", ends_at, starts_at)

    return unless overlapping_appointments.exists?

    errors.add(:barber, "is not available for the selected time")
  end
end
