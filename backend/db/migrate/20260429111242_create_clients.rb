class CreateClients < ActiveRecord::Migration[8.1]
  def change
    create_table :clients do |t|
      t.string :first_name, null: false
      t.string :last_name
      t.string :email, null: false
      t.string :phone
      t.boolean :marketing_opt_in, null: false, default: false
      t.integer :preferred_contact_channel, null: false, default: 0
      t.text :notes

      t.timestamps
    end

    add_index :clients, :email
  end
end
