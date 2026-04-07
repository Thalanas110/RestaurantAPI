# API Documentation

## Base URL

When served from XAMPP:

```text
http://localhost/restaurant/backend/public
```

All routes are versioned under:

```text
/api/v1
```

## Response Format

```json
{
  "success": true,
  "message": "OK",
  "data": {}
}
```

## Endpoints

### Health

- `GET /api/v1/health`

### Admin Auth and Dashboard

- `POST /api/v1/admin/auth/login`
- `POST /api/v1/admin/auth/logout` (requires `Authorization: Bearer <token>`)
- `GET /api/v1/admin/auth/me` (requires bearer token)
- `GET /api/v1/admin/dashboard/summary` (requires bearer token)
- `GET /api/v1/admin/dashboard/recent-orders?limit=10` (requires bearer token)
- `GET /api/v1/admin/dashboard/recent-reservations?limit=10` (requires bearer token)
- `GET /api/v1/admin/dashboard/recent-contact-messages?limit=10` (requires bearer token)

Body fields for admin login:

- `email` (string, required)
- `password` (string, required)

Default seeded admin credentials after running `database/seed.sql`:

- `email`: `admin@restaurant.local`
- `password`: `Admin@12345`

### Company Profile

- `GET /api/v1/company-profile`
- `PUT /api/v1/company-profile`

Body fields for `PUT`:

- `business_name` (string, required)
- `mission` (string, required)
- `vision` (string, required)
- `about_text` (string, required)
- `phone` (string, required)
- `email` (string, required)
- `address_line` (string, required)
- `google_map_embed_url` (string, required)
- `opening_hours_json` (JSON object/string, optional)

### Social Links

- `GET /api/v1/social-links?only_active=true`
- `GET /api/v1/social-links/{id}`
- `POST /api/v1/social-links`
- `PUT /api/v1/social-links/{id}`
- `DELETE /api/v1/social-links/{id}`

Body fields:

- `platform` (string, required)
- `url` (string, required)
- `is_active` (bool/int, optional)
- `display_order` (int, optional)

### Customers

- `GET /api/v1/customers`
- `GET /api/v1/customers/{id}`
- `POST /api/v1/customers`
- `PUT /api/v1/customers/{id}`
- `DELETE /api/v1/customers/{id}`

Body fields:

- `first_name` (string, required)
- `last_name` (string, required)
- `email` (string, required)
- `phone` (string, optional)

### Services

- `GET /api/v1/services?only_active=true`
- `GET /api/v1/services/{id}`
- `POST /api/v1/services`
- `PUT /api/v1/services/{id}`
- `DELETE /api/v1/services/{id}`

Body fields:

- `title` (string, required)
- `description` (string, required)
- `icon` (string, optional)
- `is_active` (bool/int, optional)
- `display_order` (int, optional)

### Team Members

- `GET /api/v1/team-members?only_active=true`
- `GET /api/v1/team-members/{id}`
- `POST /api/v1/team-members`
- `PUT /api/v1/team-members/{id}`
- `DELETE /api/v1/team-members/{id}`

Body fields:

- `full_name` (string, required)
- `role_title` (string, required)
- `bio` (string, optional)
- `image_url` (string, optional)
- `social_url` (string, optional)
- `is_active` (bool/int, optional)
- `display_order` (int, optional)

### Testimonials

- `GET /api/v1/testimonials?only_approved=true`
- `GET /api/v1/testimonials/{id}`
- `POST /api/v1/testimonials`
- `PUT /api/v1/testimonials/{id}`
- `DELETE /api/v1/testimonials/{id}`

Body fields:

- `customer_name` (string, required)
- `customer_title` (string, optional)
- `rating` (int 1-5, required)
- `message` (string, required)
- `is_featured` (bool/int, optional)
- `is_approved` (bool/int, optional)

### Contact Messages

- `GET /api/v1/contact-messages`
- `GET /api/v1/contact-messages/{id}`
- `POST /api/v1/contact-messages`
- `PATCH /api/v1/contact-messages/{id}/status`
- `DELETE /api/v1/contact-messages/{id}`

Body fields for create:

- `full_name` (string, required)
- `email` (string, required)
- `phone` (string, optional)
- `subject` (string, required)
- `message` (string, required)

Body fields for status update:

- `status` (`new` | `read` | `closed`)

### Menu Categories

- `GET /api/v1/menu-categories?only_active=true`
- `GET /api/v1/menu-categories/{id}`
- `POST /api/v1/menu-categories`
- `PUT /api/v1/menu-categories/{id}`
- `DELETE /api/v1/menu-categories/{id}`

Body fields:

- `name` (string, required)
- `description` (string, optional)
- `is_active` (bool/int, optional)
- `display_order` (int, optional)

### Menu Items

- `GET /api/v1/menu-items?category_id=1&only_available=true`
- `GET /api/v1/menu-items/{id}`
- `POST /api/v1/menu-items`
- `PUT /api/v1/menu-items/{id}`
- `DELETE /api/v1/menu-items/{id}`

Body fields:

- `category_id` (int, required)
- `name` (string, required)
- `description` (string, optional)
- `price` (decimal, required)
- `image_url` (string, optional)
- `is_available` (bool/int, optional)
- `spice_level` (`none` | `mild` | `medium` | `hot`, optional)
- `prep_minutes` (int, optional)

### Restaurant Tables

- `GET /api/v1/restaurant-tables?only_active=true`
- `GET /api/v1/restaurant-tables/{id}`
- `POST /api/v1/restaurant-tables`
- `PUT /api/v1/restaurant-tables/{id}`
- `DELETE /api/v1/restaurant-tables/{id}`

Body fields:

- `table_code` (string, required)
- `capacity` (int, required)
- `location_note` (string, optional)
- `is_active` (bool/int, optional)

### Reservations

- `GET /api/v1/reservations?status=confirmed`
- `GET /api/v1/reservations/{id}`
- `POST /api/v1/reservations`
- `PATCH /api/v1/reservations/{id}/status`
- `DELETE /api/v1/reservations/{id}`

Body fields for create:

- `customer_id` (int, optional)
- `guest_name` (string, required)
- `guest_email` (string, required)
- `guest_phone` (string, required)
- `party_size` (int, required)
- `reservation_datetime` (datetime string, required)
- `special_request` (string, optional)

Body fields for status update:

- `status` (`pending` | `confirmed` | `seated` | `completed` | `cancelled`, required)
- `table_id` (int, optional)

### Orders

- `GET /api/v1/orders?status=pending`
- `GET /api/v1/orders/{id}`
- `POST /api/v1/orders`
- `PATCH /api/v1/orders/{id}/status`
- `DELETE /api/v1/orders/{id}`

Body fields for create:

- `customer_id` (int, optional)
- `reservation_id` (int, optional)
- `order_type` (`dine_in` | `takeaway` | `delivery`, optional)
- `notes` (string, optional)
- `tax_rate` (decimal, optional, default `0.12`)
- `items` (array, required):
  - `menu_item_id` (int, required)
  - `quantity` (int, required)
  - `special_note` (string, optional)

Body fields for status update:

- `status` (`pending` | `preparing` | `ready` | `served` | `completed` | `cancelled`)

## Example: Create Order

`POST /api/v1/orders`

```json
{
  "customer_id": 1,
  "order_type": "dine_in",
  "tax_rate": 0.12,
  "items": [
    { "menu_item_id": 3, "quantity": 2 },
    { "menu_item_id": 7, "quantity": 1, "special_note": "No onions" }
  ]
}
```

## Stored Procedure Rule

This backend is designed so controller/model data operations map to routines:

```sql
CALL getCustomers();
CALL createReservation(...);
CALL updateOrderStatus(...);
```

Minimal SQL text is exposed in app code beyond `CALL procedureName`.
