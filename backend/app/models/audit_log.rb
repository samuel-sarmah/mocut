class AuditLog < ApplicationRecord
  belongs_to :actor, class_name: "User", inverse_of: :audit_logs

  enum :status, { success: 0, failure: 1 }, default: :success

  validates :action, :resource_type, presence: true
end
