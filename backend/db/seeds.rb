owner = User.find_or_initialize_by(email: "owner@safecut.local")
owner.assign_attributes(
	first_name: "Shop",
	last_name: "Owner",
	role: :owner,
	active: true,
	password: "ChangeMe123!",
	password_confirmation: "ChangeMe123!"
)
owner.save!

barber = User.find_or_initialize_by(email: "barber@safecut.local")
barber.assign_attributes(
	first_name: "Alex",
	last_name: "Barber",
	role: :barber,
	active: true,
	password: "ChangeMe123!",
	password_confirmation: "ChangeMe123!"
)
barber.save!

[
	{ name: "Classic Cut", duration_minutes: 30, price_cents: 3000, description: "Traditional haircut and finish" },
	{ name: "Fade", duration_minutes: 45, price_cents: 4500, description: "Skin fade with precision blending" },
	{ name: "Beard Trim", duration_minutes: 20, price_cents: 2000, description: "Shape and line-up" }
].each do |attrs|
	ShopService.find_or_create_by!(name: attrs[:name]) do |service|
		service.duration_minutes = attrs[:duration_minutes]
		service.price_cents = attrs[:price_cents]
		service.description = attrs[:description]
		service.active = true
	end
end
