class Api::V1::AppointmentsController < ApplicationController
  skip_before_action :authenticate_user!, only: [:create]
  before_action :require_owner_or_barber!, only: [:index]
  before_action :set_appointment, only: [:update]

  def index
    if current_user.owner?
      appointments = Appointment.for_owner_calendar
      return render json: appointments.map(&:owner_payload)
    end

    appointments = Appointment.for_barber_today(current_user.id)
    render json: appointments.map(&:barber_payload)
  end

  def create
    service = ShopService.find(params[:service_id])

    client = Client.find_or_initialize_by(email: client_params[:email].to_s.downcase)
    client.assign_attributes(client_params)
    client.save!

    appointment = Appointment.new(appointment_params.merge(client: client, service: service))
    appointment.ends_at ||= appointment.starts_at + service.duration_minutes.minutes
    appointment.barber = assignable_barber_for(appointment)

    unless appointment.barber
      return render json: { errors: ["No appointment availability for the selected time"] }, status: :unprocessable_entity
    end

    if appointment.save
      AuditLog.create!(
        actor: current_user,
        action: "appointment.create",
        resource_type: "Appointment",
        resource_id: appointment.id,
        status: :success,
        metadata: { starts_at: appointment.starts_at, barber_id: barber.id }
      ) if current_user

      render json: appointment.owner_payload, status: :created
    else
      render json: { errors: appointment.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Service not found" }, status: :not_found
  rescue ActiveRecord::RecordInvalid => e
    render json: { errors: [e.message] }, status: :unprocessable_entity
  end

  def update
    unless current_user.owner? || @appointment.barber_id == current_user.id
      return render_forbidden
    end

    permitted = current_user.owner? ? owner_update_params : barber_update_params

    if @appointment.update(permitted)
      AuditLog.create!(
        actor: current_user,
        action: "appointment.update",
        resource_type: "Appointment",
        resource_id: @appointment.id,
        status: :success,
        metadata: permitted.to_h
      )

      render json: current_user.owner? ? @appointment.owner_payload : @appointment.barber_payload
    else
      render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def set_appointment
    @appointment = Appointment.find(params[:id])
  end

  def client_params
    params.require(:client).permit(:first_name, :last_name, :email, :phone, :marketing_opt_in)
  end

  def appointment_params
    params.require(:appointment).permit(:starts_at, :ends_at, :notes, :deposit_cents, :no_show_fee_cents, :stripe_payment_intent_id)
  end

  def owner_update_params
    params.require(:appointment).permit(:status, :notes, :barber_id)
  end

  def barber_update_params
    params.require(:appointment).permit(:status, :notes)
  end

  def assignable_barber_for(appointment)
    User.barber
      .where(active: true)
      .order(:id)
      .detect do |barber|
        Appointment
          .where(barber_id: barber.id)
          .where("starts_at < ? AND ends_at > ?", appointment.ends_at, appointment.starts_at)
          .none?
      end
  end
end
