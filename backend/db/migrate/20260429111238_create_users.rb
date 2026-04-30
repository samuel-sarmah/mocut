class CreateUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :users do |t|
      t.string :first_name, null: false
      t.string :last_name, null: false
      t.string :email, null: false
      t.string :phone
      t.integer :role, null: false, default: 1
      t.string :password_digest
      t.boolean :active, null: false, default: true

      t.timestamps
    end
    add_index :users, :email, unique: true
  end
end
