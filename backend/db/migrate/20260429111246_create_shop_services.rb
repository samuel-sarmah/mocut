class CreateShopServices < ActiveRecord::Migration[8.1]
  def change
    create_table :shop_services do |t|
      t.string :name, null: false
      t.integer :duration_minutes, null: false
      t.integer :price_cents, null: false
      t.boolean :active, null: false, default: true
      t.text :description

      t.timestamps
    end
  end
end
