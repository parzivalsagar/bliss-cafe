# API Documentation

Base URL: `http://localhost:5000/api`

No authentication token is required for these APIs.

Every response is JSON:

- Success: `{ "success": true, "message": "...", "data": ... }`
- Error: `{ "success": false, "message": "..." }`

| Code | Meaning |
| --- | --- |
| 200 | OK |
| 201 | Created |
| 400 | Validation error / invalid ID / duplicate email |
| 401 | Wrong email or password |
| 404 | Record not found |
| 500 | Server error |

---

## Users

### POST `/api/users/register`

Headers: `Content-Type: application/json`

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Test123"
}
```

Success `201`:

```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": { "id": "665f...", "name": "Jane Doe", "email": "jane@example.com" }
}
```

Errors:

```json
{ "success": false, "message": "Name, email and password are required." }
```

```json
{ "success": false, "message": "An account with this email already exists." }
```

### POST `/api/users/login`

```json
{ "email": "jane@example.com", "password": "Test123" }
```

Success `200`:

```json
{
  "success": true,
  "message": "Login successful.",
  "data": { "id": "665f...", "name": "Jane Doe", "email": "jane@example.com" }
}
```

Error `401`:

```json
{ "success": false, "message": "Invalid email or password." }
```

Missing fields → `400` with `Email and password are required.`

---

## Products

### GET `/api/products`

Success `200`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "665f...",
      "name": "Cappuccino",
      "description": "Espresso with steamed milk foam.",
      "price": 120,
      "category": "Hot Coffee"
    }
  ]
}
```

### GET `/api/products/:id`

Success `200` returns a single product object in `data`.
Invalid ID → `400 Invalid product ID.`; valid but unknown ID → `404 Product not found.`

### POST `/api/products`

```json
{
  "name": "Caramel Latte",
  "description": "Latte with caramel syrup.",
  "price": 170,
  "category": "Hot Coffee"
}
```

`description` and `category` are optional. Success `201` returns the created product in `data`.
Missing name or price → `400 Product name and price are required.`

### PUT `/api/products/:id`

Send only the fields to change:

```json
{ "price": 180, "description": "Updated price." }
```

Success `200` returns the updated product. Invalid ID → `400`; unknown ID → `404`.

### DELETE `/api/products/:id`

Success `200` returns the deleted product. Invalid ID → `400`; unknown ID → `404`.

---

## Orders

### POST `/api/orders`

```json
{
  "userId": "665f...",
  "products": [
    { "productId": "1", "name": "Cappuccino", "price": 120, "quantity": 2 }
  ],
  "totalAmount": 240,
  "status": "Pending"
}
```

`totalAmount` is optional — if omitted, the server calculates it from `price × quantity`.
`status` defaults to `Pending`.

Success `201`:

```json
{
  "success": true,
  "message": "Order placed successfully.",
  "data": {
    "_id": "665f...",
    "userId": "665f...",
    "products": [
      { "productId": "1", "name": "Cappuccino", "price": 120, "quantity": 2 }
    ],
    "totalAmount": 240,
    "status": "Pending",
    "orderDate": "2026-01-01T10:00:00.000Z"
  }
}
```

Error `400`:

```json
{ "success": false, "message": "userId and at least one product are required." }
```

### GET `/api/orders`

Success `200` returns all orders in `data`, newest first.

### GET `/api/orders/:id`

Success `200` returns one order in `data`. Invalid ID → `400 Invalid order ID.`; unknown ID → `404 Order not found.`

### PUT `/api/orders/:id`

```json
{ "status": "Confirmed" }
```

Success `200` returns the updated order. Missing status → `400 Status is required.`

### DELETE `/api/orders/:id`

Success `200` returns the deleted order. Invalid ID → `400`; unknown ID → `404`.

---

## MongoDB collections (`brew_bliss`)

| Collection | Fields |
| --- | --- |
| `users` | `name`, `email` (unique), `password` (bcrypt hash) |
| `products` | `name`, `description`, `price`, `category` |
| `orders` | `userId`, `products`, `totalAmount`, `status`, `orderDate` |
