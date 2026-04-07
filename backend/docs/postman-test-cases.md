# Postman Test Cases

This document contains ready-to-run Postman test cases for the Restaurant MVC API.

## Exact Files to Import in Postman

Import these directly in Postman (`Import` button):

- `docs/postman/restaurant-api.postman_collection.json`
- `docs/postman/restaurant-local.postman_environment.json`

Absolute paths:

- `E:/xampp/htdocs/restaurant/backend/docs/postman/restaurant-api.postman_collection.json`
- `E:/xampp/htdocs/restaurant/backend/docs/postman/restaurant-local.postman_environment.json`

Then select environment `Restaurant Local` and run the collection in folder order.

Admin dashboard requests are included in the imported collection under:

- `12 - Admin Dashboard`

Seeded admin credentials (after importing `database/schema.sql`):

- `email`: `admin@restaurant.local`
- `password`: `Admin@12345`

## 1. Postman Environment Setup

Create a Postman environment named `Restaurant Local` with these variables:

- `base_url` = `http://localhost/restaurant/backend/public/api/v1`
- `company_profile_id` = `1`
- `social_link_id` = ``
- `customer_id` = ``
- `service_id` = ``
- `team_member_id` = ``
- `testimonial_id` = ``
- `contact_message_id` = ``
- `menu_category_id` = ``
- `menu_item_id` = ``
- `table_id` = ``
- `reservation_id` = ``
- `order_id` = ``

## 2. Shared Postman Test Snippets

Use this basic success assertion in requests expected to succeed:

```javascript
pm.test("Status is success code", function () {
  pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});

pm.test("Body has success true", function () {
  const json = pm.response.json();
  pm.expect(json.success).to.eql(true);
});
```

Use this validation error assertion for negative cases:

```javascript
pm.test("Status is 422", function () {
  pm.response.to.have.status(422);
});

pm.test("Body has success false", function () {
  const json = pm.response.json();
  pm.expect(json.success).to.eql(false);
});
```

## 3. Test Cases by Endpoint

### 3.1 Health

#### TC-001: Health Check

- Method: `GET`
- URL: `{{base_url}}/health`
- Body: none
- Expected:
  - HTTP `200`
  - `success=true`
  - `data.status=healthy`
- Tests:

```javascript
pm.response.to.have.status(200);
const json = pm.response.json();
pm.expect(json.success).to.eql(true);
pm.expect(json.data.status).to.eql("healthy");
```

### 3.2 Company Profile

#### TC-002: Upsert Company Profile

- Method: `PUT`
- URL: `{{base_url}}/company-profile`
- Body (raw JSON):

```json
{
  "business_name": "Sunset Bistro",
  "mission": "Serve fresh and memorable meals.",
  "vision": "Become the most loved family restaurant.",
  "about_text": "Sunset Bistro is a modern casual dining restaurant.",
  "phone": "+63-917-111-2222",
  "email": "hello@sunsetbistro.com",
  "address_line": "123 Sunset Ave, Cebu City",
  "google_map_embed_url": "https://maps.google.com",
  "opening_hours_json": {
    "monday": "10:00-22:00",
    "tuesday": "10:00-22:00"
  }
}
```

- Expected: HTTP `200`, saved profile returned.

#### TC-003: Get Company Profile

- Method: `GET`
- URL: `{{base_url}}/company-profile`
- Expected:
  - HTTP `200`
  - `data.id=1`
  - Contains mission/vision/about/contact/map fields

### 3.3 Social Links (CRUD)

#### TC-004: Create Social Link

- Method: `POST`
- URL: `{{base_url}}/social-links`
- Body:

```json
{
  "platform": "facebook",
  "url": "https://facebook.com/sunsetbistro",
  "is_active": 1,
  "display_order": 1
}
```

- Tests:

```javascript
pm.response.to.have.status(201);
const json = pm.response.json();
pm.environment.set("social_link_id", json.data.id);
```

#### TC-005: Get Social Link by ID

- Method: `GET`
- URL: `{{base_url}}/social-links/{{social_link_id}}`
- Expected: HTTP `200`, id matches variable.

#### TC-006: Update Social Link

- Method: `PUT`
- URL: `{{base_url}}/social-links/{{social_link_id}}`
- Body:

```json
{
  "platform": "facebook",
  "url": "https://facebook.com/sunset-bistro-updated",
  "is_active": 1,
  "display_order": 2
}
```

#### TC-007: Delete Social Link

- Method: `DELETE`
- URL: `{{base_url}}/social-links/{{social_link_id}}`
- Expected: HTTP `200`.

### 3.4 Customers (CRUD)

#### TC-008: Create Customer

- Method: `POST`
- URL: `{{base_url}}/customers`
- Body:

```json
{
  "first_name": "Juan",
  "last_name": "Dela Cruz",
  "email": "juan.delacruz@example.com",
  "phone": "+63-912-345-6789"
}
```

- Tests:

```javascript
pm.response.to.have.status(201);
const json = pm.response.json();
pm.environment.set("customer_id", json.data.id);
```

#### TC-009: Get Customer by ID

- `GET {{base_url}}/customers/{{customer_id}}`

#### TC-010: Update Customer

- `PUT {{base_url}}/customers/{{customer_id}}`
- Body:

```json
{
  "first_name": "Juan",
  "last_name": "Dela Cruz",
  "email": "juan.dc@example.com",
  "phone": "+63-912-000-0000"
}
```

#### TC-011: Delete Customer

- `DELETE {{base_url}}/customers/{{customer_id}}`

### 3.5 Services (CRUD)

#### TC-012: Create Service

- `POST {{base_url}}/services`
- Body:

```json
{
  "title": "Catering",
  "description": "Full-service catering for events.",
  "icon": "utensils",
  "is_active": 1,
  "display_order": 1
}
```

- Save `service_id` from response.

#### TC-013: Get Services

- `GET {{base_url}}/services?only_active=true`

#### TC-014: Update Service

- `PUT {{base_url}}/services/{{service_id}}`

#### TC-015: Delete Service

- `DELETE {{base_url}}/services/{{service_id}}`

### 3.6 Team Members (CRUD)

#### TC-016: Create Team Member

- `POST {{base_url}}/team-members`
- Body:

```json
{
  "full_name": "Maria Santos",
  "role_title": "Head Chef",
  "bio": "Specialist in fusion cuisine.",
  "image_url": "https://example.com/maria.jpg",
  "social_url": "https://instagram.com/maria",
  "is_active": 1,
  "display_order": 1
}
```

- Save `team_member_id`.

#### TC-017: Get Team Member by ID

- `GET {{base_url}}/team-members/{{team_member_id}}`

#### TC-018: Update Team Member

- `PUT {{base_url}}/team-members/{{team_member_id}}`

#### TC-019: Delete Team Member

- `DELETE {{base_url}}/team-members/{{team_member_id}}`

### 3.7 Testimonials (CRUD)

#### TC-020: Create Testimonial

- `POST {{base_url}}/testimonials`
- Body:

```json
{
  "customer_name": "Ana Reyes",
  "customer_title": "Food Blogger",
  "rating": 5,
  "message": "Amazing food and very warm service!",
  "is_featured": 1,
  "is_approved": 1
}
```

- Save `testimonial_id`.

#### TC-021: Get Testimonials

- `GET {{base_url}}/testimonials?only_approved=true`

#### TC-022: Update Testimonial

- `PUT {{base_url}}/testimonials/{{testimonial_id}}`

#### TC-023: Delete Testimonial

- `DELETE {{base_url}}/testimonials/{{testimonial_id}}`

### 3.8 Contact Messages

#### TC-024: Create Contact Message

- `POST {{base_url}}/contact-messages`
- Body:

```json
{
  "full_name": "Pedro Ramos",
  "email": "pedro@example.com",
  "phone": "+63-900-111-2222",
  "subject": "Private Event Inquiry",
  "message": "Do you host birthday events for 30 pax?"
}
```

- Save `contact_message_id`.

#### TC-025: List Contact Messages

- `GET {{base_url}}/contact-messages`

#### TC-026: Update Contact Message Status

- `PATCH {{base_url}}/contact-messages/{{contact_message_id}}/status`
- Body:

```json
{
  "status": "read"
}
```

#### TC-027: Delete Contact Message

- `DELETE {{base_url}}/contact-messages/{{contact_message_id}}`

### 3.9 Menu Categories and Menu Items

#### TC-028: Create Menu Category

- `POST {{base_url}}/menu-categories`
- Body:

```json
{
  "name": "Main Dishes",
  "description": "Hearty mains",
  "is_active": 1,
  "display_order": 1
}
```

- Save `menu_category_id`.

#### TC-029: Create Menu Item

- `POST {{base_url}}/menu-items`
- Body:

```json
{
  "category_id": {{menu_category_id}},
  "name": "Grilled Salmon",
  "description": "Served with lemon butter sauce.",
  "price": 450.00,
  "is_available": 1,
  "spice_level": "none",
  "prep_minutes": 20
}
```

- Save `menu_item_id`.

#### TC-030: Get Menu Items by Category

- `GET {{base_url}}/menu-items?category_id={{menu_category_id}}&only_available=true`

#### TC-031: Update Menu Item

- `PUT {{base_url}}/menu-items/{{menu_item_id}}`

#### TC-032: Delete Menu Item

- `DELETE {{base_url}}/menu-items/{{menu_item_id}}`

#### TC-033: Delete Menu Category

- `DELETE {{base_url}}/menu-categories/{{menu_category_id}}`

### 3.10 Restaurant Tables and Reservations

#### TC-034: Create Restaurant Table

- `POST {{base_url}}/restaurant-tables`
- Body:

```json
{
  "table_code": "T-01",
  "capacity": 4,
  "location_note": "Window side",
  "is_active": 1
}
```

- Save `table_id`.

#### TC-035: Create Reservation

- `POST {{base_url}}/reservations`
- Body:

```json
{
  "customer_id": {{customer_id}},
  "guest_name": "Juan Dela Cruz",
  "guest_email": "juan.dc@example.com",
  "guest_phone": "+63-912-000-0000",
  "party_size": 4,
  "reservation_datetime": "2026-04-10 19:00:00",
  "special_request": "Birthday setup"
}
```

- Save `reservation_id`.

#### TC-036: Update Reservation Status to Confirmed

- `PATCH {{base_url}}/reservations/{{reservation_id}}/status`
- Body:

```json
{
  "status": "confirmed",
  "table_id": {{table_id}}
}
```

#### TC-037: Get Reservation by ID

- `GET {{base_url}}/reservations/{{reservation_id}}`

### 3.11 Orders

#### TC-038: Create Order with Items

- `POST {{base_url}}/orders`
- Body:

```json
{
  "customer_id": {{customer_id}},
  "reservation_id": {{reservation_id}},
  "order_type": "dine_in",
  "tax_rate": 0.12,
  "items": [
    {
      "menu_item_id": {{menu_item_id}},
      "quantity": 2,
      "special_note": "Less salt"
    }
  ]
}
```

- Save `order_id`.
- Assert `subtotal`, `tax_amount`, and `total_amount` are greater than `0`.

#### TC-039: Update Order Status

- `PATCH {{base_url}}/orders/{{order_id}}/status`
- Body:

```json
{
  "status": "preparing"
}
```

#### TC-040: Get Order by ID

- `GET {{base_url}}/orders/{{order_id}}`
- Assert `data.items` is an array with at least one element.

#### TC-041: Complete Order

- `PATCH {{base_url}}/orders/{{order_id}}/status`
- Body:

```json
{
  "status": "completed"
}
```

#### TC-042: Delete Order

- `DELETE {{base_url}}/orders/{{order_id}}`

### 3.12 Cleanup

Run these cleanup requests in sequence:

1. `DELETE /reservations/{{reservation_id}}`
2. `DELETE /restaurant-tables/{{table_id}}`
3. `DELETE /customers/{{customer_id}}`

## 4. Negative Test Cases

### TC-043: Missing required field

- Endpoint: `POST {{base_url}}/customers`
- Body:

```json
{
  "first_name": "NoEmail"
}
```

- Expected:
  - HTTP `422`
  - `success=false`
  - Validation message for required field

### TC-044: Invalid rating range

- Endpoint: `POST {{base_url}}/testimonials`
- Body:

```json
{
  "customer_name": "Invalid Rating",
  "rating": 10,
  "message": "Should fail"
}
```

- Expected: HTTP `422`

### TC-045: Not found resource

- Endpoint: `GET {{base_url}}/customers/999999`
- Expected: HTTP `404`, `success=false`

## 5. Recommended Postman Folder Order

1. Health
2. Company Profile
3. Social Links
4. Customers
5. Services
6. Team Members
7. Testimonials
8. Contact Messages
9. Menu Categories
10. Menu Items
11. Restaurant Tables
12. Reservations
13. Orders
14. Negative Cases
15. Cleanup

This order ensures dependencies (like IDs for `menu_item_id`, `reservation_id`, and `order_id`) are created before dependent tests run.
