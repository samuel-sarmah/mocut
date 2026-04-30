class CreateAppointments < ActiveRecord::Migration[8.1]
  def change
    create_table :appointments do |t|
      t.references :client, null: false, foreign_key: true
      t.references :barber, null: false, foreign_key: { to_table: :users }
      t.references :service, null: false, foreign_key: { to_table: :shop_services }
      t.datetime :starts_at, null: false
      t.datetime :ends_at, null: false
      t.integer :status, null: false, default: 0
      t.integer :deposit_cents
      t.integer :no_show_fee_cents
      t.string :stripe_payment_intent_id
      t.text :notes

      t.timestamps
    end

    add_index :appointments, [:barber_id, :starts_at]
  end
end
