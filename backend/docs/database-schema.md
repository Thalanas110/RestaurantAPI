# Database Schema Documentation

Database name: `restaurant_api`

Full executable schema + routine definitions:

- `database/schema.sql`

Seed data (admin + restaurant details):

- `database/seed.sql`

## Tables Overview

### `admin_users`

Admin dashboard accounts:

- full name and unique email
- password hash (bcrypt)
- role (`super_admin`, `manager`)
- active flag and last login timestamp

### `admin_sessions`

Bearer-token sessions for admin authentication:

- linked admin user
- hashed token (`sha256`)
- expiry and revoke timestamps
- metadata (IP, user-agent)

### `company_profiles`

Stores core company/restaurant profile for Home/About/Contact sections:

- business identity, mission/vision, about text
- contact details and address
- Google map embed URL
- opening hours JSON

### `social_links`

Social media links shown on website:

- platform
- URL
- active flag
- display order

### `customers`

Customer master records:

- first name, last name
- email (unique)
- phone

### `services`

Business services for services page/cards:

- title, description, icon
- active flag
- display order

### `team_members`

Team page members:

- name and role title
- bio, image, social URL
- active flag
- display order

### `testimonials`

Testimonials page entries:

- customer name/title
- rating and message
- featured/approved flags

### `contact_messages`

Contact page submissions:

- sender details
- subject and message
- status (`new`, `read`, `closed`)

### `menu_categories`

Menu grouping categories:

- name and description
- active flag
- display order

### `menu_items`

Restaurant menu records:

- belongs to category
- name, description, price
- availability status
- spice level and prep time

### `restaurant_tables`

Physical dining table metadata:

- table code
- capacity
- location note
- active flag

### `reservations`

Booking records:

- optional customer link
- guest details
- party size and reservation datetime
- status and optional assigned table

### `orders`

Order header records:

- generated order number
- optional customer/reservation links
- order type and status
- subtotal/tax/total
- notes

### `order_items`

Order line items:

- belongs to order
- menu item reference
- quantity, unit price, line total
- optional special note

## Relationships

- `admin_sessions.admin_user_id -> admin_users.id`
- `menu_items.category_id -> menu_categories.id`
- `reservations.customer_id -> customers.id`
- `reservations.table_id -> restaurant_tables.id`
- `orders.customer_id -> customers.id`
- `orders.reservation_id -> reservations.id`
- `order_items.order_id -> orders.id`
- `order_items.menu_item_id -> menu_items.id`

## Stored Procedures (Routines)

All API data operations are routed through procedures.

### Admin Auth and Dashboard

- `getAdminUserByEmail`
- `updateAdminLastLogin`
- `createAdminSession`
- `getAdminSessionByTokenHash`
- `revokeAdminSessionByTokenHash`
- `getAdminDashboardSummary`
- `getAdminRecentOrders`
- `getAdminRecentReservations`
- `getAdminRecentContactMessages`

### Company Profile

- `getCompanyProfile`
- `upsertCompanyProfile`

### Social Links

- `getSocialLinks`
- `getSocialLinkById`
- `createSocialLink`
- `updateSocialLink`
- `deleteSocialLink`

### Customers

- `getCustomers`
- `getCustomerById`
- `createCustomer`
- `updateCustomer`
- `deleteCustomer`

### Services

- `getServices`
- `getServiceById`
- `createService`
- `updateService`
- `deleteService`

### Team Members

- `getTeamMembers`
- `getTeamMemberById`
- `createTeamMember`
- `updateTeamMember`
- `deleteTeamMember`

### Testimonials

- `getTestimonials`
- `getTestimonialById`
- `createTestimonial`
- `updateTestimonial`
- `deleteTestimonial`

### Contact Messages

- `getContactMessages`
- `getContactMessageById`
- `createContactMessage`
- `updateContactMessageStatus`
- `deleteContactMessage`

### Menu Categories

- `getMenuCategories`
- `getMenuCategoryById`
- `createMenuCategory`
- `updateMenuCategory`
- `deleteMenuCategory`

### Menu Items

- `getMenuItems`
- `getMenuItemById`
- `createMenuItem`
- `updateMenuItem`
- `deleteMenuItem`

### Restaurant Tables

- `getRestaurantTables`
- `getRestaurantTableById`
- `createRestaurantTable`
- `updateRestaurantTable`
- `deleteRestaurantTable`

### Reservations

- `getReservations`
- `getReservationById`
- `createReservation`
- `updateReservationStatus`
- `deleteReservation`

### Orders

- `getOrders`
- `getOrderById`
- `getOrderItemsByOrderId`
- `createOrder`
- `addOrderItem`
- `recalculateOrderTotals`
- `updateOrderStatus`
- `deleteOrder`

## Notes

- Each table includes `created_at` and `updated_at` (except `order_items` has only `created_at`).
- `order_items` are deleted automatically when parent order is deleted (cascade).
- This routine-first design supports your requirement of keeping app-side queries minimal and mostly in `CALL procedureName(...)` form.
