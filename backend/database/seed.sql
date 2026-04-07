SET NAMES utf8mb4;
USE restaurant_api;

-- Admin user seed
INSERT INTO admin_users (
    full_name,
    email,
    password_hash,
    role,
    is_active
) VALUES (
    'System Administrator',
    'admin@restaurant.local',
    '$2y$10$cP7ht3TcmFUxXUWw3t/sm.7vjwYSNWiZAQLoTI/agIzbEXpst79KK',
    'super_admin',
    1
)
ON DUPLICATE KEY UPDATE
    full_name = VALUES(full_name),
    password_hash = VALUES(password_hash),
    role = VALUES(role),
    is_active = VALUES(is_active),
    updated_at = CURRENT_TIMESTAMP;

-- Company profile seed (Home/About/Contact details)
INSERT INTO company_profiles (
    id,
    business_name,
    mission,
    vision,
    about_text,
    phone,
    email,
    address_line,
    google_map_embed_url,
    opening_hours_json
) VALUES (
    1,
    'Harbor Fire Grill',
    'Serve elevated comfort food with warm, personal hospitality.',
    'Be the go-to family dining destination in the city.',
    'Harbor Fire Grill is a modern neighborhood restaurant focused on fresh ingredients, soulful flavors, and memorable dining experiences.',
    '+63-917-800-1122',
    'hello@harborfiregrill.com',
    '88 Riverside Avenue, Cebu City',
    'https://maps.google.com/?q=Riverside+Avenue+Cebu+City',
    JSON_OBJECT(
        'monday', '10:00-22:00',
        'tuesday', '10:00-22:00',
        'wednesday', '10:00-22:00',
        'thursday', '10:00-22:00',
        'friday', '10:00-23:00',
        'saturday', '10:00-23:00',
        'sunday', '10:00-21:00'
    )
)
ON DUPLICATE KEY UPDATE
    business_name = VALUES(business_name),
    mission = VALUES(mission),
    vision = VALUES(vision),
    about_text = VALUES(about_text),
    phone = VALUES(phone),
    email = VALUES(email),
    address_line = VALUES(address_line),
    google_map_embed_url = VALUES(google_map_embed_url),
    opening_hours_json = VALUES(opening_hours_json),
    updated_at = CURRENT_TIMESTAMP;

-- Social links
INSERT INTO social_links (platform, url, is_active, display_order)
SELECT 'facebook', 'https://facebook.com/harborfiregrill', 1, 1
WHERE NOT EXISTS (
    SELECT 1 FROM social_links WHERE platform = 'facebook' AND url = 'https://facebook.com/harborfiregrill'
);

INSERT INTO social_links (platform, url, is_active, display_order)
SELECT 'instagram', 'https://instagram.com/harborfiregrill', 1, 2
WHERE NOT EXISTS (
    SELECT 1 FROM social_links WHERE platform = 'instagram' AND url = 'https://instagram.com/harborfiregrill'
);

INSERT INTO social_links (platform, url, is_active, display_order)
SELECT 'tiktok', 'https://tiktok.com/@harborfiregrill', 1, 3
WHERE NOT EXISTS (
    SELECT 1 FROM social_links WHERE platform = 'tiktok' AND url = 'https://tiktok.com/@harborfiregrill'
);

-- Services
INSERT INTO services (title, description, icon, is_active, display_order)
SELECT 'Dine-In Experience', 'Comfortable seating and curated menu for family and group dining.', 'utensils', 1, 1
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE title = 'Dine-In Experience'
);

INSERT INTO services (title, description, icon, is_active, display_order)
SELECT 'Private Events', 'Celebrate birthdays, company dinners, and special moments with us.', 'calendar', 1, 2
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE title = 'Private Events'
);

INSERT INTO services (title, description, icon, is_active, display_order)
SELECT 'Catering', 'Custom menu packages for off-site events and corporate functions.', 'truck', 1, 3
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE title = 'Catering'
);

-- Team members
INSERT INTO team_members (full_name, role_title, bio, image_url, social_url, is_active, display_order)
SELECT
    'Chef Maria Santos',
    'Executive Chef',
    'Specializes in modern Filipino comfort cuisine and wood-fire cooking.',
    'https://images.example.com/team/chef-maria.jpg',
    'https://instagram.com/chefmaria',
    1,
    1
WHERE NOT EXISTS (
    SELECT 1 FROM team_members WHERE full_name = 'Chef Maria Santos' AND role_title = 'Executive Chef'
);

INSERT INTO team_members (full_name, role_title, bio, image_url, social_url, is_active, display_order)
SELECT
    'Paolo Rivera',
    'Restaurant Manager',
    'Focused on service excellence, operations, and customer care.',
    'https://images.example.com/team/paolo.jpg',
    'https://linkedin.com/in/paolorivera',
    1,
    2
WHERE NOT EXISTS (
    SELECT 1 FROM team_members WHERE full_name = 'Paolo Rivera' AND role_title = 'Restaurant Manager'
);

-- Testimonials
INSERT INTO testimonials (customer_name, customer_title, rating, message, is_featured, is_approved)
SELECT
    'Angela Cruz',
    'Lifestyle Blogger',
    5,
    'The grilled salmon and truffle pasta were outstanding. Service was warm and fast.',
    1,
    1
WHERE NOT EXISTS (
    SELECT 1 FROM testimonials
    WHERE customer_name = 'Angela Cruz'
      AND message = 'The grilled salmon and truffle pasta were outstanding. Service was warm and fast.'
);

INSERT INTO testimonials (customer_name, customer_title, rating, message, is_featured, is_approved)
SELECT
    'Mark Dela Torre',
    'Entrepreneur',
    5,
    'Great venue for team dinners. Staff handled everything smoothly.',
    1,
    1
WHERE NOT EXISTS (
    SELECT 1 FROM testimonials
    WHERE customer_name = 'Mark Dela Torre'
      AND message = 'Great venue for team dinners. Staff handled everything smoothly.'
);

-- Menu categories
INSERT INTO menu_categories (name, description, is_active, display_order)
VALUES ('Appetizers', 'Light starters to open your appetite.', 1, 1)
ON DUPLICATE KEY UPDATE
    description = VALUES(description),
    is_active = VALUES(is_active),
    display_order = VALUES(display_order),
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO menu_categories (name, description, is_active, display_order)
VALUES ('Main Dishes', 'Hearty mains with signature flavors.', 1, 2)
ON DUPLICATE KEY UPDATE
    description = VALUES(description),
    is_active = VALUES(is_active),
    display_order = VALUES(display_order),
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO menu_categories (name, description, is_active, display_order)
VALUES ('Desserts', 'Sweet endings made fresh daily.', 1, 3)
ON DUPLICATE KEY UPDATE
    description = VALUES(description),
    is_active = VALUES(is_active),
    display_order = VALUES(display_order),
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO menu_categories (name, description, is_active, display_order)
VALUES ('Beverages', 'Refreshing drinks and house specials.', 1, 4)
ON DUPLICATE KEY UPDATE
    description = VALUES(description),
    is_active = VALUES(is_active),
    display_order = VALUES(display_order),
    updated_at = CURRENT_TIMESTAMP;

-- Menu items
INSERT INTO menu_items (
    category_id,
    name,
    description,
    price,
    image_url,
    is_available,
    spice_level,
    prep_minutes
)
SELECT
    mc.id,
    'Crispy Calamari',
    'Golden fried calamari with lemon aioli.',
    320.00,
    'https://images.example.com/menu/calamari.jpg',
    1,
    'none',
    12
FROM menu_categories mc
WHERE mc.name = 'Appetizers'
  AND NOT EXISTS (
      SELECT 1 FROM menu_items mi WHERE mi.name = 'Crispy Calamari'
  );

INSERT INTO menu_items (
    category_id,
    name,
    description,
    price,
    image_url,
    is_available,
    spice_level,
    prep_minutes
)
SELECT
    mc.id,
    'Harbor Fire Burger',
    'Juicy flame-grilled beef patty with house sauce.',
    390.00,
    'https://images.example.com/menu/burger.jpg',
    1,
    'mild',
    15
FROM menu_categories mc
WHERE mc.name = 'Main Dishes'
  AND NOT EXISTS (
      SELECT 1 FROM menu_items mi WHERE mi.name = 'Harbor Fire Burger'
  );

INSERT INTO menu_items (
    category_id,
    name,
    description,
    price,
    image_url,
    is_available,
    spice_level,
    prep_minutes
)
SELECT
    mc.id,
    'Grilled Salmon Plate',
    'Pan-seared salmon with roasted vegetables and lemon butter.',
    520.00,
    'https://images.example.com/menu/salmon.jpg',
    1,
    'none',
    20
FROM menu_categories mc
WHERE mc.name = 'Main Dishes'
  AND NOT EXISTS (
      SELECT 1 FROM menu_items mi WHERE mi.name = 'Grilled Salmon Plate'
  );

INSERT INTO menu_items (
    category_id,
    name,
    description,
    price,
    image_url,
    is_available,
    spice_level,
    prep_minutes
)
SELECT
    mc.id,
    'Molten Lava Cake',
    'Warm chocolate cake with vanilla ice cream.',
    220.00,
    'https://images.example.com/menu/lava-cake.jpg',
    1,
    'none',
    10
FROM menu_categories mc
WHERE mc.name = 'Desserts'
  AND NOT EXISTS (
      SELECT 1 FROM menu_items mi WHERE mi.name = 'Molten Lava Cake'
  );

INSERT INTO menu_items (
    category_id,
    name,
    description,
    price,
    image_url,
    is_available,
    spice_level,
    prep_minutes
)
SELECT
    mc.id,
    'Citrus Iced Tea',
    'House-blend black tea with fresh citrus.',
    120.00,
    'https://images.example.com/menu/iced-tea.jpg',
    1,
    'none',
    5
FROM menu_categories mc
WHERE mc.name = 'Beverages'
  AND NOT EXISTS (
      SELECT 1 FROM menu_items mi WHERE mi.name = 'Citrus Iced Tea'
  );

-- Restaurant tables
INSERT INTO restaurant_tables (table_code, capacity, location_note, is_active)
VALUES ('T-01', 2, 'Window side', 1)
ON DUPLICATE KEY UPDATE
    capacity = VALUES(capacity),
    location_note = VALUES(location_note),
    is_active = VALUES(is_active),
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO restaurant_tables (table_code, capacity, location_note, is_active)
VALUES ('T-02', 4, 'Main floor', 1)
ON DUPLICATE KEY UPDATE
    capacity = VALUES(capacity),
    location_note = VALUES(location_note),
    is_active = VALUES(is_active),
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO restaurant_tables (table_code, capacity, location_note, is_active)
VALUES ('T-03', 6, 'Near private section', 1)
ON DUPLICATE KEY UPDATE
    capacity = VALUES(capacity),
    location_note = VALUES(location_note),
    is_active = VALUES(is_active),
    updated_at = CURRENT_TIMESTAMP;

-- Sample contact message for admin dashboard visibility
INSERT INTO contact_messages (full_name, email, phone, subject, message, status)
SELECT
    'Liza Fernandez',
    'liza.fernandez@example.com',
    '+63-918-123-4567',
    'Table Reservation Inquiry',
    'Hello, do you accept reservations for 12 guests this Saturday at 7 PM?',
    'new'
WHERE NOT EXISTS (
    SELECT 1 FROM contact_messages
    WHERE email = 'liza.fernandez@example.com'
      AND subject = 'Table Reservation Inquiry'
);
