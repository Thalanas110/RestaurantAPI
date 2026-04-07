SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS restaurant_api
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE restaurant_api;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS admin_sessions;
DROP TABLE IF EXISTS admin_users;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS reservations;
DROP TABLE IF EXISTS restaurant_tables;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS menu_categories;
DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS testimonials;
DROP TABLE IF EXISTS team_members;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS social_links;
DROP TABLE IF EXISTS company_profiles;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE admin_users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'manager') NOT NULL DEFAULT 'manager',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    last_login_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_admin_users_email (email),
    KEY idx_admin_users_active (is_active, role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE admin_sessions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    admin_user_id BIGINT UNSIGNED NOT NULL,
    token_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    revoked_at DATETIME NULL,
    ip_address VARCHAR(45) NULL,
    user_agent VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_admin_sessions_token_hash (token_hash),
    KEY idx_admin_sessions_validity (expires_at, revoked_at),
    CONSTRAINT fk_admin_sessions_user FOREIGN KEY (admin_user_id)
        REFERENCES admin_users (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE company_profiles (
    id TINYINT UNSIGNED NOT NULL,
    business_name VARCHAR(150) NOT NULL,
    mission TEXT NOT NULL,
    vision TEXT NOT NULL,
    about_text TEXT NOT NULL,
    phone VARCHAR(40) NOT NULL,
    email VARCHAR(120) NOT NULL,
    address_line VARCHAR(255) NOT NULL,
    google_map_embed_url VARCHAR(500) NOT NULL,
    opening_hours_json JSON NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE social_links (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    platform VARCHAR(50) NOT NULL,
    url VARCHAR(255) NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_social_links_active (is_active, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE customers (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone VARCHAR(40) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_customers_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE services (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(100) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_services_active (is_active, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE team_members (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    role_title VARCHAR(120) NOT NULL,
    bio TEXT NULL,
    image_url VARCHAR(255) NULL,
    social_url VARCHAR(255) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_team_members_active (is_active, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE testimonials (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    customer_name VARCHAR(120) NOT NULL,
    customer_title VARCHAR(120) NULL,
    rating TINYINT UNSIGNED NOT NULL,
    message TEXT NOT NULL,
    is_featured TINYINT(1) NOT NULL DEFAULT 1,
    is_approved TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_testimonials_approved (is_approved, is_featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE contact_messages (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone VARCHAR(40) NULL,
    subject VARCHAR(180) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'read', 'closed') NOT NULL DEFAULT 'new',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_contact_messages_status (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE menu_categories (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    description TEXT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_menu_categories_name (name),
    KEY idx_menu_categories_active (is_active, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE menu_items (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    category_id INT UNSIGNED NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255) NULL,
    is_available TINYINT(1) NOT NULL DEFAULT 1,
    spice_level ENUM('none', 'mild', 'medium', 'hot') NOT NULL DEFAULT 'none',
    prep_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 10,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_menu_items_category (category_id),
    KEY idx_menu_items_available (is_available),
    CONSTRAINT fk_menu_items_category FOREIGN KEY (category_id)
        REFERENCES menu_categories (id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE restaurant_tables (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    table_code VARCHAR(20) NOT NULL,
    capacity TINYINT UNSIGNED NOT NULL,
    location_note VARCHAR(120) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_restaurant_tables_code (table_code),
    KEY idx_restaurant_tables_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE reservations (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    customer_id BIGINT UNSIGNED NULL,
    table_id INT UNSIGNED NULL,
    guest_name VARCHAR(120) NOT NULL,
    guest_email VARCHAR(120) NOT NULL,
    guest_phone VARCHAR(40) NOT NULL,
    party_size TINYINT UNSIGNED NOT NULL,
    reservation_datetime DATETIME NOT NULL,
    special_request TEXT NULL,
    status ENUM('pending', 'confirmed', 'seated', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_reservations_datetime (reservation_datetime),
    KEY idx_reservations_status (status),
    CONSTRAINT fk_reservations_customer FOREIGN KEY (customer_id)
        REFERENCES customers (id)
        ON UPDATE CASCADE
        ON DELETE SET NULL,
    CONSTRAINT fk_reservations_table FOREIGN KEY (table_id)
        REFERENCES restaurant_tables (id)
        ON UPDATE CASCADE
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE orders (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_number VARCHAR(30) NOT NULL,
    customer_id BIGINT UNSIGNED NULL,
    reservation_id BIGINT UNSIGNED NULL,
    order_type ENUM('dine_in', 'takeaway', 'delivery') NOT NULL DEFAULT 'dine_in',
    status ENUM('pending', 'preparing', 'ready', 'served', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
    subtotal DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    tax_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    notes TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_orders_order_number (order_number),
    KEY idx_orders_status (status),
    CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id)
        REFERENCES customers (id)
        ON UPDATE CASCADE
        ON DELETE SET NULL,
    CONSTRAINT fk_orders_reservation FOREIGN KEY (reservation_id)
        REFERENCES reservations (id)
        ON UPDATE CASCADE
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE order_items (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_id BIGINT UNSIGNED NOT NULL,
    menu_item_id INT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    line_total DECIMAL(10, 2) NOT NULL,
    special_note VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_order_items_order_id (order_id),
    KEY idx_order_items_menu_item_id (menu_item_id),
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id)
        REFERENCES orders (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_order_items_menu_item FOREIGN KEY (menu_item_id)
        REFERENCES menu_items (id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
    'Your Restaurant Name',
    'Deliver outstanding dining experiences.',
    'Be the most loved restaurant in the city.',
    'We are a customer-first restaurant committed to quality food and warm hospitality.',
    '+63-000-000-0000',
    'hello@restaurant.local',
    'Sample Address, City',
    'https://maps.google.com',
    JSON_OBJECT('monday', '10:00-22:00', 'tuesday', '10:00-22:00')
)
ON DUPLICATE KEY UPDATE id = id;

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
ON DUPLICATE KEY UPDATE email = email;

DELIMITER $$

DROP PROCEDURE IF EXISTS getAdminUserByEmail $$
DROP PROCEDURE IF EXISTS updateAdminLastLogin $$
DROP PROCEDURE IF EXISTS createAdminSession $$
DROP PROCEDURE IF EXISTS getAdminSessionByTokenHash $$
DROP PROCEDURE IF EXISTS revokeAdminSessionByTokenHash $$
DROP PROCEDURE IF EXISTS getAdminDashboardSummary $$
DROP PROCEDURE IF EXISTS getAdminRecentOrders $$
DROP PROCEDURE IF EXISTS getAdminRecentReservations $$
DROP PROCEDURE IF EXISTS getAdminRecentContactMessages $$

DROP PROCEDURE IF EXISTS getCompanyProfile $$
DROP PROCEDURE IF EXISTS upsertCompanyProfile $$

DROP PROCEDURE IF EXISTS getSocialLinks $$
DROP PROCEDURE IF EXISTS getSocialLinkById $$
DROP PROCEDURE IF EXISTS createSocialLink $$
DROP PROCEDURE IF EXISTS updateSocialLink $$
DROP PROCEDURE IF EXISTS deleteSocialLink $$

DROP PROCEDURE IF EXISTS getCustomers $$
DROP PROCEDURE IF EXISTS getCustomerById $$
DROP PROCEDURE IF EXISTS createCustomer $$
DROP PROCEDURE IF EXISTS updateCustomer $$
DROP PROCEDURE IF EXISTS deleteCustomer $$

DROP PROCEDURE IF EXISTS getServices $$
DROP PROCEDURE IF EXISTS getServiceById $$
DROP PROCEDURE IF EXISTS createService $$
DROP PROCEDURE IF EXISTS updateService $$
DROP PROCEDURE IF EXISTS deleteService $$

DROP PROCEDURE IF EXISTS getTeamMembers $$
DROP PROCEDURE IF EXISTS getTeamMemberById $$
DROP PROCEDURE IF EXISTS createTeamMember $$
DROP PROCEDURE IF EXISTS updateTeamMember $$
DROP PROCEDURE IF EXISTS deleteTeamMember $$

DROP PROCEDURE IF EXISTS getTestimonials $$
DROP PROCEDURE IF EXISTS getTestimonialById $$
DROP PROCEDURE IF EXISTS createTestimonial $$
DROP PROCEDURE IF EXISTS updateTestimonial $$
DROP PROCEDURE IF EXISTS deleteTestimonial $$

DROP PROCEDURE IF EXISTS getContactMessages $$
DROP PROCEDURE IF EXISTS getContactMessageById $$
DROP PROCEDURE IF EXISTS createContactMessage $$
DROP PROCEDURE IF EXISTS updateContactMessageStatus $$
DROP PROCEDURE IF EXISTS deleteContactMessage $$

DROP PROCEDURE IF EXISTS getMenuCategories $$
DROP PROCEDURE IF EXISTS getMenuCategoryById $$
DROP PROCEDURE IF EXISTS createMenuCategory $$
DROP PROCEDURE IF EXISTS updateMenuCategory $$
DROP PROCEDURE IF EXISTS deleteMenuCategory $$

DROP PROCEDURE IF EXISTS getMenuItems $$
DROP PROCEDURE IF EXISTS getMenuItemById $$
DROP PROCEDURE IF EXISTS createMenuItem $$
DROP PROCEDURE IF EXISTS updateMenuItem $$
DROP PROCEDURE IF EXISTS deleteMenuItem $$

DROP PROCEDURE IF EXISTS getRestaurantTables $$
DROP PROCEDURE IF EXISTS getRestaurantTableById $$
DROP PROCEDURE IF EXISTS createRestaurantTable $$
DROP PROCEDURE IF EXISTS updateRestaurantTable $$
DROP PROCEDURE IF EXISTS deleteRestaurantTable $$

DROP PROCEDURE IF EXISTS getReservations $$
DROP PROCEDURE IF EXISTS getReservationById $$
DROP PROCEDURE IF EXISTS createReservation $$
DROP PROCEDURE IF EXISTS updateReservationStatus $$
DROP PROCEDURE IF EXISTS deleteReservation $$

DROP PROCEDURE IF EXISTS getOrders $$
DROP PROCEDURE IF EXISTS getOrderById $$
DROP PROCEDURE IF EXISTS getOrderItemsByOrderId $$
DROP PROCEDURE IF EXISTS createOrder $$
DROP PROCEDURE IF EXISTS addOrderItem $$
DROP PROCEDURE IF EXISTS recalculateOrderTotals $$
DROP PROCEDURE IF EXISTS updateOrderStatus $$
DROP PROCEDURE IF EXISTS deleteOrder $$

CREATE PROCEDURE getAdminUserByEmail(IN p_email VARCHAR(150))
BEGIN
    SELECT
        id,
        full_name,
        email,
        password_hash,
        role,
        is_active,
        last_login_at,
        created_at,
        updated_at
    FROM admin_users
    WHERE email = p_email
      AND is_active = 1
    LIMIT 1;
END $$

CREATE PROCEDURE updateAdminLastLogin(IN p_admin_user_id BIGINT)
BEGIN
    UPDATE admin_users
    SET last_login_at = NOW(),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_admin_user_id;

    SELECT
        id,
        full_name,
        email,
        role,
        is_active,
        last_login_at
    FROM admin_users
    WHERE id = p_admin_user_id;
END $$

CREATE PROCEDURE createAdminSession(
    IN p_admin_user_id BIGINT,
    IN p_token_hash CHAR(64),
    IN p_expires_at DATETIME,
    IN p_ip_address VARCHAR(45),
    IN p_user_agent VARCHAR(255)
)
BEGIN
    INSERT INTO admin_sessions (
        admin_user_id,
        token_hash,
        expires_at,
        ip_address,
        user_agent
    ) VALUES (
        p_admin_user_id,
        p_token_hash,
        p_expires_at,
        p_ip_address,
        p_user_agent
    );

    SELECT
        s.id,
        s.admin_user_id,
        s.token_hash,
        s.expires_at,
        s.revoked_at,
        s.ip_address,
        s.user_agent,
        s.created_at
    FROM admin_sessions s
    WHERE s.id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE getAdminSessionByTokenHash(IN p_token_hash CHAR(64))
BEGIN
    SELECT
        s.id AS session_id,
        s.admin_user_id,
        s.token_hash,
        s.expires_at,
        s.revoked_at,
        s.created_at AS session_created_at,
        u.full_name,
        u.email,
        u.role,
        u.is_active
    FROM admin_sessions s
    INNER JOIN admin_users u ON u.id = s.admin_user_id
    WHERE s.token_hash = p_token_hash
      AND s.revoked_at IS NULL
      AND s.expires_at > NOW()
      AND u.is_active = 1
    LIMIT 1;
END $$

CREATE PROCEDURE revokeAdminSessionByTokenHash(IN p_token_hash CHAR(64))
BEGIN
    UPDATE admin_sessions
    SET revoked_at = NOW()
    WHERE token_hash = p_token_hash
      AND revoked_at IS NULL;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getAdminDashboardSummary()
BEGIN
    SELECT
        (SELECT COUNT(*) FROM customers) AS total_customers,
        (SELECT COUNT(*) FROM reservations WHERE status IN ('pending', 'confirmed')) AS active_reservations,
        (SELECT COUNT(*) FROM orders WHERE status IN ('pending', 'preparing', 'ready')) AS active_orders,
        (SELECT COUNT(*) FROM contact_messages WHERE status = 'new') AS unread_contact_messages,
        (SELECT IFNULL(SUM(total_amount), 0.00) FROM orders WHERE status = 'completed') AS completed_sales_total;
END $$

CREATE PROCEDURE getAdminRecentOrders(IN p_limit INT)
BEGIN
    SELECT
        o.id,
        o.order_number,
        o.order_type,
        o.status,
        o.total_amount,
        o.created_at,
        CONCAT(c.first_name, ' ', c.last_name) AS customer_name
    FROM orders o
    LEFT JOIN customers c ON c.id = o.customer_id
    ORDER BY o.created_at DESC
    LIMIT p_limit;
END $$

CREATE PROCEDURE getAdminRecentReservations(IN p_limit INT)
BEGIN
    SELECT
        r.id,
        r.guest_name,
        r.party_size,
        r.reservation_datetime,
        r.status,
        r.created_at,
        rt.table_code
    FROM reservations r
    LEFT JOIN restaurant_tables rt ON rt.id = r.table_id
    ORDER BY r.created_at DESC
    LIMIT p_limit;
END $$

CREATE PROCEDURE getAdminRecentContactMessages(IN p_limit INT)
BEGIN
    SELECT
        id,
        full_name,
        email,
        subject,
        status,
        created_at
    FROM contact_messages
    ORDER BY created_at DESC
    LIMIT p_limit;
END $$

CREATE PROCEDURE getCompanyProfile()
BEGIN
    SELECT *
    FROM company_profiles
    WHERE id = 1;
END $$

CREATE PROCEDURE upsertCompanyProfile(
    IN p_business_name VARCHAR(150),
    IN p_mission TEXT,
    IN p_vision TEXT,
    IN p_about_text TEXT,
    IN p_phone VARCHAR(40),
    IN p_email VARCHAR(120),
    IN p_address_line VARCHAR(255),
    IN p_google_map_embed_url VARCHAR(500),
    IN p_opening_hours_json JSON
)
BEGIN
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
        p_business_name,
        p_mission,
        p_vision,
        p_about_text,
        p_phone,
        p_email,
        p_address_line,
        p_google_map_embed_url,
        p_opening_hours_json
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

    CALL getCompanyProfile();
END $$

CREATE PROCEDURE getSocialLinks(IN p_only_active TINYINT)
BEGIN
    SELECT *
    FROM social_links
    WHERE (p_only_active = 0 OR is_active = 1)
    ORDER BY display_order ASC, id ASC;
END $$

CREATE PROCEDURE getSocialLinkById(IN p_social_link_id INT)
BEGIN
    SELECT *
    FROM social_links
    WHERE id = p_social_link_id;
END $$

CREATE PROCEDURE createSocialLink(
    IN p_platform VARCHAR(50),
    IN p_url VARCHAR(255),
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    INSERT INTO social_links (platform, url, is_active, display_order)
    VALUES (p_platform, p_url, p_is_active, p_display_order);

    SELECT *
    FROM social_links
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateSocialLink(
    IN p_social_link_id INT,
    IN p_platform VARCHAR(50),
    IN p_url VARCHAR(255),
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    UPDATE social_links
    SET platform = p_platform,
        url = p_url,
        is_active = p_is_active,
        display_order = p_display_order,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_social_link_id;

    SELECT *
    FROM social_links
    WHERE id = p_social_link_id;
END $$

CREATE PROCEDURE deleteSocialLink(IN p_social_link_id INT)
BEGIN
    DELETE FROM social_links
    WHERE id = p_social_link_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getCustomers()
BEGIN
    SELECT *
    FROM customers
    ORDER BY created_at DESC;
END $$

CREATE PROCEDURE getCustomerById(IN p_customer_id BIGINT)
BEGIN
    SELECT *
    FROM customers
    WHERE id = p_customer_id;
END $$

CREATE PROCEDURE createCustomer(
    IN p_first_name VARCHAR(80),
    IN p_last_name VARCHAR(80),
    IN p_email VARCHAR(120),
    IN p_phone VARCHAR(40)
)
BEGIN
    INSERT INTO customers (first_name, last_name, email, phone)
    VALUES (p_first_name, p_last_name, p_email, p_phone);

    SELECT *
    FROM customers
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateCustomer(
    IN p_customer_id BIGINT,
    IN p_first_name VARCHAR(80),
    IN p_last_name VARCHAR(80),
    IN p_email VARCHAR(120),
    IN p_phone VARCHAR(40)
)
BEGIN
    UPDATE customers
    SET first_name = p_first_name,
        last_name = p_last_name,
        email = p_email,
        phone = p_phone,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_customer_id;

    SELECT *
    FROM customers
    WHERE id = p_customer_id;
END $$

CREATE PROCEDURE deleteCustomer(IN p_customer_id BIGINT)
BEGIN
    DELETE FROM customers
    WHERE id = p_customer_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getServices(IN p_only_active TINYINT)
BEGIN
    SELECT *
    FROM services
    WHERE (p_only_active = 0 OR is_active = 1)
    ORDER BY display_order ASC, id ASC;
END $$

CREATE PROCEDURE getServiceById(IN p_service_id INT)
BEGIN
    SELECT *
    FROM services
    WHERE id = p_service_id;
END $$

CREATE PROCEDURE createService(
    IN p_title VARCHAR(150),
    IN p_description TEXT,
    IN p_icon VARCHAR(100),
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    INSERT INTO services (title, description, icon, is_active, display_order)
    VALUES (p_title, p_description, p_icon, p_is_active, p_display_order);

    SELECT *
    FROM services
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateService(
    IN p_service_id INT,
    IN p_title VARCHAR(150),
    IN p_description TEXT,
    IN p_icon VARCHAR(100),
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    UPDATE services
    SET title = p_title,
        description = p_description,
        icon = p_icon,
        is_active = p_is_active,
        display_order = p_display_order,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_service_id;

    SELECT *
    FROM services
    WHERE id = p_service_id;
END $$

CREATE PROCEDURE deleteService(IN p_service_id INT)
BEGIN
    DELETE FROM services
    WHERE id = p_service_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getTeamMembers(IN p_only_active TINYINT)
BEGIN
    SELECT *
    FROM team_members
    WHERE (p_only_active = 0 OR is_active = 1)
    ORDER BY display_order ASC, id ASC;
END $$

CREATE PROCEDURE getTeamMemberById(IN p_team_member_id INT)
BEGIN
    SELECT *
    FROM team_members
    WHERE id = p_team_member_id;
END $$

CREATE PROCEDURE createTeamMember(
    IN p_full_name VARCHAR(120),
    IN p_role_title VARCHAR(120),
    IN p_bio TEXT,
    IN p_image_url VARCHAR(255),
    IN p_social_url VARCHAR(255),
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    INSERT INTO team_members (
        full_name, role_title, bio, image_url, social_url, is_active, display_order
    ) VALUES (
        p_full_name, p_role_title, p_bio, p_image_url, p_social_url, p_is_active, p_display_order
    );

    SELECT *
    FROM team_members
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateTeamMember(
    IN p_team_member_id INT,
    IN p_full_name VARCHAR(120),
    IN p_role_title VARCHAR(120),
    IN p_bio TEXT,
    IN p_image_url VARCHAR(255),
    IN p_social_url VARCHAR(255),
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    UPDATE team_members
    SET full_name = p_full_name,
        role_title = p_role_title,
        bio = p_bio,
        image_url = p_image_url,
        social_url = p_social_url,
        is_active = p_is_active,
        display_order = p_display_order,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_team_member_id;

    SELECT *
    FROM team_members
    WHERE id = p_team_member_id;
END $$

CREATE PROCEDURE deleteTeamMember(IN p_team_member_id INT)
BEGIN
    DELETE FROM team_members
    WHERE id = p_team_member_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getTestimonials(IN p_only_approved TINYINT)
BEGIN
    SELECT *
    FROM testimonials
    WHERE (p_only_approved = 0 OR is_approved = 1)
    ORDER BY created_at DESC;
END $$

CREATE PROCEDURE getTestimonialById(IN p_testimonial_id INT)
BEGIN
    SELECT *
    FROM testimonials
    WHERE id = p_testimonial_id;
END $$

CREATE PROCEDURE createTestimonial(
    IN p_customer_name VARCHAR(120),
    IN p_customer_title VARCHAR(120),
    IN p_rating TINYINT,
    IN p_message TEXT,
    IN p_is_featured TINYINT,
    IN p_is_approved TINYINT
)
BEGIN
    INSERT INTO testimonials (
        customer_name, customer_title, rating, message, is_featured, is_approved
    ) VALUES (
        p_customer_name, p_customer_title, p_rating, p_message, p_is_featured, p_is_approved
    );

    SELECT *
    FROM testimonials
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateTestimonial(
    IN p_testimonial_id INT,
    IN p_customer_name VARCHAR(120),
    IN p_customer_title VARCHAR(120),
    IN p_rating TINYINT,
    IN p_message TEXT,
    IN p_is_featured TINYINT,
    IN p_is_approved TINYINT
)
BEGIN
    UPDATE testimonials
    SET customer_name = p_customer_name,
        customer_title = p_customer_title,
        rating = p_rating,
        message = p_message,
        is_featured = p_is_featured,
        is_approved = p_is_approved,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_testimonial_id;

    SELECT *
    FROM testimonials
    WHERE id = p_testimonial_id;
END $$

CREATE PROCEDURE deleteTestimonial(IN p_testimonial_id INT)
BEGIN
    DELETE FROM testimonials
    WHERE id = p_testimonial_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getContactMessages()
BEGIN
    SELECT *
    FROM contact_messages
    ORDER BY created_at DESC;
END $$

CREATE PROCEDURE getContactMessageById(IN p_contact_message_id BIGINT)
BEGIN
    SELECT *
    FROM contact_messages
    WHERE id = p_contact_message_id;
END $$

CREATE PROCEDURE createContactMessage(
    IN p_full_name VARCHAR(120),
    IN p_email VARCHAR(120),
    IN p_phone VARCHAR(40),
    IN p_subject VARCHAR(180),
    IN p_message TEXT
)
BEGIN
    INSERT INTO contact_messages (full_name, email, phone, subject, message)
    VALUES (p_full_name, p_email, p_phone, p_subject, p_message);

    SELECT *
    FROM contact_messages
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateContactMessageStatus(
    IN p_contact_message_id BIGINT,
    IN p_status VARCHAR(20)
)
BEGIN
    UPDATE contact_messages
    SET status = p_status,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_contact_message_id;

    SELECT *
    FROM contact_messages
    WHERE id = p_contact_message_id;
END $$

CREATE PROCEDURE deleteContactMessage(IN p_contact_message_id BIGINT)
BEGIN
    DELETE FROM contact_messages
    WHERE id = p_contact_message_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getMenuCategories(IN p_only_active TINYINT)
BEGIN
    SELECT *
    FROM menu_categories
    WHERE (p_only_active = 0 OR is_active = 1)
    ORDER BY display_order ASC, id ASC;
END $$

CREATE PROCEDURE getMenuCategoryById(IN p_category_id INT)
BEGIN
    SELECT *
    FROM menu_categories
    WHERE id = p_category_id;
END $$

CREATE PROCEDURE createMenuCategory(
    IN p_name VARCHAR(120),
    IN p_description TEXT,
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    INSERT INTO menu_categories (name, description, is_active, display_order)
    VALUES (p_name, p_description, p_is_active, p_display_order);

    SELECT *
    FROM menu_categories
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateMenuCategory(
    IN p_category_id INT,
    IN p_name VARCHAR(120),
    IN p_description TEXT,
    IN p_is_active TINYINT,
    IN p_display_order INT
)
BEGIN
    UPDATE menu_categories
    SET name = p_name,
        description = p_description,
        is_active = p_is_active,
        display_order = p_display_order,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_category_id;

    SELECT *
    FROM menu_categories
    WHERE id = p_category_id;
END $$

CREATE PROCEDURE deleteMenuCategory(IN p_category_id INT)
BEGIN
    DELETE FROM menu_categories
    WHERE id = p_category_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getMenuItems(
    IN p_category_id INT,
    IN p_only_available TINYINT
)
BEGIN
    SELECT
        mi.*,
        mc.name AS category_name
    FROM menu_items mi
    INNER JOIN menu_categories mc ON mc.id = mi.category_id
    WHERE (p_category_id IS NULL OR mi.category_id = p_category_id)
      AND (p_only_available = 0 OR mi.is_available = 1)
    ORDER BY mc.display_order ASC, mi.name ASC;
END $$

CREATE PROCEDURE getMenuItemById(IN p_menu_item_id INT)
BEGIN
    SELECT
        mi.*,
        mc.name AS category_name
    FROM menu_items mi
    INNER JOIN menu_categories mc ON mc.id = mi.category_id
    WHERE mi.id = p_menu_item_id;
END $$

CREATE PROCEDURE createMenuItem(
    IN p_category_id INT,
    IN p_name VARCHAR(150),
    IN p_description TEXT,
    IN p_price DECIMAL(10, 2),
    IN p_image_url VARCHAR(255),
    IN p_is_available TINYINT,
    IN p_spice_level VARCHAR(20),
    IN p_prep_minutes SMALLINT
)
BEGIN
    INSERT INTO menu_items (
        category_id, name, description, price, image_url, is_available, spice_level, prep_minutes
    ) VALUES (
        p_category_id, p_name, p_description, p_price, p_image_url, p_is_available, p_spice_level, p_prep_minutes
    );

    CALL getMenuItemById(LAST_INSERT_ID());
END $$

CREATE PROCEDURE updateMenuItem(
    IN p_menu_item_id INT,
    IN p_category_id INT,
    IN p_name VARCHAR(150),
    IN p_description TEXT,
    IN p_price DECIMAL(10, 2),
    IN p_image_url VARCHAR(255),
    IN p_is_available TINYINT,
    IN p_spice_level VARCHAR(20),
    IN p_prep_minutes SMALLINT
)
BEGIN
    UPDATE menu_items
    SET category_id = p_category_id,
        name = p_name,
        description = p_description,
        price = p_price,
        image_url = p_image_url,
        is_available = p_is_available,
        spice_level = p_spice_level,
        prep_minutes = p_prep_minutes,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_menu_item_id;

    CALL getMenuItemById(p_menu_item_id);
END $$

CREATE PROCEDURE deleteMenuItem(IN p_menu_item_id INT)
BEGIN
    DELETE FROM menu_items
    WHERE id = p_menu_item_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getRestaurantTables(IN p_only_active TINYINT)
BEGIN
    SELECT *
    FROM restaurant_tables
    WHERE (p_only_active = 0 OR is_active = 1)
    ORDER BY table_code ASC;
END $$

CREATE PROCEDURE getRestaurantTableById(IN p_table_id INT)
BEGIN
    SELECT *
    FROM restaurant_tables
    WHERE id = p_table_id;
END $$

CREATE PROCEDURE createRestaurantTable(
    IN p_table_code VARCHAR(20),
    IN p_capacity TINYINT,
    IN p_location_note VARCHAR(120),
    IN p_is_active TINYINT
)
BEGIN
    INSERT INTO restaurant_tables (table_code, capacity, location_note, is_active)
    VALUES (p_table_code, p_capacity, p_location_note, p_is_active);

    SELECT *
    FROM restaurant_tables
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE updateRestaurantTable(
    IN p_table_id INT,
    IN p_table_code VARCHAR(20),
    IN p_capacity TINYINT,
    IN p_location_note VARCHAR(120),
    IN p_is_active TINYINT
)
BEGIN
    UPDATE restaurant_tables
    SET table_code = p_table_code,
        capacity = p_capacity,
        location_note = p_location_note,
        is_active = p_is_active,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_table_id;

    SELECT *
    FROM restaurant_tables
    WHERE id = p_table_id;
END $$

CREATE PROCEDURE deleteRestaurantTable(IN p_table_id INT)
BEGIN
    DELETE FROM restaurant_tables
    WHERE id = p_table_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getReservations(IN p_status VARCHAR(20))
BEGIN
    SELECT
        r.*,
        CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
        rt.table_code
    FROM reservations r
    LEFT JOIN customers c ON c.id = r.customer_id
    LEFT JOIN restaurant_tables rt ON rt.id = r.table_id
    WHERE (p_status IS NULL OR p_status = '' OR r.status = p_status)
    ORDER BY r.reservation_datetime DESC;
END $$

CREATE PROCEDURE getReservationById(IN p_reservation_id BIGINT)
BEGIN
    SELECT
        r.*,
        CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
        rt.table_code
    FROM reservations r
    LEFT JOIN customers c ON c.id = r.customer_id
    LEFT JOIN restaurant_tables rt ON rt.id = r.table_id
    WHERE r.id = p_reservation_id;
END $$

CREATE PROCEDURE createReservation(
    IN p_customer_id BIGINT,
    IN p_guest_name VARCHAR(120),
    IN p_guest_email VARCHAR(120),
    IN p_guest_phone VARCHAR(40),
    IN p_party_size TINYINT,
    IN p_reservation_datetime DATETIME,
    IN p_special_request TEXT
)
BEGIN
    INSERT INTO reservations (
        customer_id,
        guest_name,
        guest_email,
        guest_phone,
        party_size,
        reservation_datetime,
        special_request
    ) VALUES (
        p_customer_id,
        p_guest_name,
        p_guest_email,
        p_guest_phone,
        p_party_size,
        p_reservation_datetime,
        p_special_request
    );

    CALL getReservationById(LAST_INSERT_ID());
END $$

CREATE PROCEDURE updateReservationStatus(
    IN p_reservation_id BIGINT,
    IN p_status VARCHAR(20),
    IN p_table_id INT
)
BEGIN
    UPDATE reservations
    SET status = p_status,
        table_id = p_table_id,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_reservation_id;

    CALL getReservationById(p_reservation_id);
END $$

CREATE PROCEDURE deleteReservation(IN p_reservation_id BIGINT)
BEGIN
    DELETE FROM reservations
    WHERE id = p_reservation_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

CREATE PROCEDURE getOrders(IN p_status VARCHAR(20))
BEGIN
    SELECT
        o.*,
        CONCAT(c.first_name, ' ', c.last_name) AS customer_name
    FROM orders o
    LEFT JOIN customers c ON c.id = o.customer_id
    WHERE (p_status IS NULL OR p_status = '' OR o.status = p_status)
    ORDER BY o.created_at DESC;
END $$

CREATE PROCEDURE getOrderById(IN p_order_id BIGINT)
BEGIN
    SELECT
        o.*,
        CONCAT(c.first_name, ' ', c.last_name) AS customer_name
    FROM orders o
    LEFT JOIN customers c ON c.id = o.customer_id
    WHERE o.id = p_order_id;
END $$

CREATE PROCEDURE getOrderItemsByOrderId(IN p_order_id BIGINT)
BEGIN
    SELECT
        oi.*,
        mi.name AS menu_item_name
    FROM order_items oi
    INNER JOIN menu_items mi ON mi.id = oi.menu_item_id
    WHERE oi.order_id = p_order_id
    ORDER BY oi.id ASC;
END $$

CREATE PROCEDURE createOrder(
    IN p_customer_id BIGINT,
    IN p_reservation_id BIGINT,
    IN p_order_type VARCHAR(20),
    IN p_notes TEXT
)
BEGIN
    DECLARE v_order_id BIGINT;

    INSERT INTO orders (
        order_number,
        customer_id,
        reservation_id,
        order_type,
        status,
        subtotal,
        tax_amount,
        total_amount,
        notes
    ) VALUES (
        '',
        p_customer_id,
        p_reservation_id,
        p_order_type,
        'pending',
        0.00,
        0.00,
        0.00,
        p_notes
    );

    SET v_order_id = LAST_INSERT_ID();

    UPDATE orders
    SET order_number = CONCAT('ORD-', DATE_FORMAT(NOW(), '%Y%m%d'), '-', LPAD(v_order_id, 6, '0'))
    WHERE id = v_order_id;

    CALL getOrderById(v_order_id);
END $$

CREATE PROCEDURE addOrderItem(
    IN p_order_id BIGINT,
    IN p_menu_item_id INT,
    IN p_quantity INT,
    IN p_special_note VARCHAR(255)
)
BEGIN
    DECLARE v_unit_price DECIMAL(10, 2);

    SELECT price
    INTO v_unit_price
    FROM menu_items
    WHERE id = p_menu_item_id;

    IF v_unit_price IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Menu item not found.';
    END IF;

    INSERT INTO order_items (
        order_id,
        menu_item_id,
        quantity,
        unit_price,
        line_total,
        special_note
    ) VALUES (
        p_order_id,
        p_menu_item_id,
        p_quantity,
        v_unit_price,
        v_unit_price * p_quantity,
        p_special_note
    );

    SELECT *
    FROM order_items
    WHERE id = LAST_INSERT_ID();
END $$

CREATE PROCEDURE recalculateOrderTotals(
    IN p_order_id BIGINT,
    IN p_tax_rate DECIMAL(7, 4)
)
BEGIN
    DECLARE v_subtotal DECIMAL(10, 2) DEFAULT 0.00;
    DECLARE v_tax_amount DECIMAL(10, 2) DEFAULT 0.00;
    DECLARE v_total DECIMAL(10, 2) DEFAULT 0.00;

    SELECT IFNULL(SUM(line_total), 0.00)
    INTO v_subtotal
    FROM order_items
    WHERE order_id = p_order_id;

    SET v_tax_amount = ROUND(v_subtotal * p_tax_rate, 2);
    SET v_total = v_subtotal + v_tax_amount;

    UPDATE orders
    SET subtotal = v_subtotal,
        tax_amount = v_tax_amount,
        total_amount = v_total,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_order_id;

    CALL getOrderById(p_order_id);
END $$

CREATE PROCEDURE updateOrderStatus(
    IN p_order_id BIGINT,
    IN p_status VARCHAR(20)
)
BEGIN
    UPDATE orders
    SET status = p_status,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_order_id;

    CALL getOrderById(p_order_id);
END $$

CREATE PROCEDURE deleteOrder(IN p_order_id BIGINT)
BEGIN
    DELETE FROM orders
    WHERE id = p_order_id;

    SELECT ROW_COUNT() AS affected_rows;
END $$

DELIMITER ;
